/**
 * Mirror the built sitemap to Google Drive so the site map is readable outside the repository.
 *
 * The build stays canonical: this copies dist/sitemap.xml, dist/sitemap-0.xml and dist/robots.txt
 * into one Drive folder and updates the same files (stable file IDs) when their bytes change.
 * Nothing is read back from Drive; a local build always wins.
 *
 * Credentials are never stored in the repository. Resolution order:
 *   1. ODA_GOOGLE_CREDENTIALS (path to an OAuth credentials JSON with client_id, client_secret,
 *      refresh_token) or GOOGLE_CLIENT_ID + GOOGLE_CLIENT_SECRET + GOOGLE_REFRESH_TOKEN;
 *   2. the default Google Workspace MCP credentials file for the owner account, when it exists.
 *
 * Usage:
 *   npm run sitemap:drive             upload changed files
 *   npm run sitemap:drive -- --dry-run   report what would change, write nothing
 *   npm run sitemap:drive -- --force     re-upload even when checksums match
 */

import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

await loadDotEnv(resolve('.env'));

const BUILD_DIR = resolve(process.env.ODA_BUILD_DIR || 'dist');
const FOLDER_NAME = process.env.ODA_DRIVE_FOLDER_NAME || 'ODA · Website';
const FOLDER_ID_ENV = process.env.ODA_DRIVE_FOLDER_ID || '';
const DEFAULT_CREDENTIALS = join(
  homedir(),
  '.google_workspace_mcp',
  'credentials',
  'daler.ai@gmail.com.json',
);
const FILES = [
  { name: 'sitemap.xml', type: 'application/xml', required: true },
  { name: 'sitemap-0.xml', type: 'application/xml', required: true },
  { name: 'robots.txt', type: 'text/plain', required: false },
];
const FOLDER_MIME = 'application/vnd.google-apps.folder';
const TOKEN_URI = 'https://oauth2.googleapis.com/token';
const API = 'https://www.googleapis.com/drive/v3';
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3';

const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');

/**
 * Minimal .env support so local settings do not need a shell wrapper.
 * Variables already present in the environment win; nothing is written back.
 */
async function loadDotEnv(path) {
  let raw;
  try {
    raw = await readFile(path, 'utf8');
  } catch {
    return false;
  }
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/i);
    if (!match || line.trim().startsWith('#')) continue;
    const value = match[2].trim().replace(/^(['"])(.*)\1$/, '$2');
    if (!(match[1] in process.env)) process.env[match[1]] = value;
  }
  return true;
}

function fail(message) {
  console.error(`sitemap:drive: ${message}`);
  process.exit(1);
}

async function loadCredentials() {
  const env = ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REFRESH_TOKEN'].map(
    (key) => process.env[key] || '',
  );
  if (env.every(Boolean)) {
    return {
      source: 'environment variables',
      client_id: env[0],
      client_secret: env[1],
      refresh_token: env[2],
    };
  }
  if (env.some(Boolean)) {
    fail('set all of GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and GOOGLE_REFRESH_TOKEN, or none of them');
  }
  const path = process.env.ODA_GOOGLE_CREDENTIALS || DEFAULT_CREDENTIALS;
  let raw;
  try {
    raw = await readFile(path, 'utf8');
  } catch {
    fail(
      `no credentials. Set ODA_GOOGLE_CREDENTIALS or GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET/GOOGLE_REFRESH_TOKEN (looked for ${path})`,
    );
  }
  const parsed = JSON.parse(raw);
  const { client_id, client_secret, refresh_token } = parsed;
  if (!client_id || !client_secret || !refresh_token) {
    fail(`credentials file ${path} lacks client_id, client_secret or refresh_token`);
  }
  return { source: path, client_id, client_secret, refresh_token };
}

async function accessToken(credentials) {
  const response = await fetch(TOKEN_URI, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: credentials.client_id,
      client_secret: credentials.client_secret,
      refresh_token: credentials.refresh_token,
      grant_type: 'refresh_token',
    }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.access_token) {
    fail(
      `token refresh failed (HTTP ${response.status}): ${payload.error_description || payload.error || 'unknown error'}`,
    );
  }
  return payload.access_token;
}

let token = '';

async function api(url, init = {}, attempt = 1) {
  const response = await fetch(url, {
    ...init,
    headers: { authorization: `Bearer ${token}`, ...(init.headers || {}) },
  });
  if (response.status === 429 || response.status >= 500) {
    if (attempt >= 4)
      fail(`${init.method || 'GET'} ${url} gave HTTP ${response.status} after ${attempt} attempts`);
    await new Promise((done) => setTimeout(done, 500 * attempt));
    return api(url, init, attempt + 1);
  }
  if (!response.ok) {
    const body = await response.text();
    fail(`${init.method || 'GET'} ${url} gave HTTP ${response.status}: ${body.slice(0, 400)}`);
  }
  return response.json();
}

async function driveIdentity() {
  const about = await api(`${API}/about?fields=user(emailAddress,displayName)`);
  return about.user;
}

async function ensureFolder(parent) {
  if (FOLDER_ID_ENV) {
    const folder = await api(`${API}/files/${FOLDER_ID_ENV}?fields=id,name,mimeType`);
    if (folder.mimeType !== FOLDER_MIME) fail(`ODA_DRIVE_FOLDER_ID ${FOLDER_ID_ENV} is not a folder`);
    return folder;
  }
  const query = [
    `name = '${FOLDER_NAME.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`,
    `mimeType = '${FOLDER_MIME}'`,
    `'${parent}' in parents`,
    'trashed = false',
  ].join(' and ');
  const found = await api(`${API}/files?q=${encodeURIComponent(query)}&fields=files(id,name)&pageSize=10`);
  if (found.files?.length === 1) return found.files[0];
  if (found.files?.length > 1)
    fail(`several Drive folders are named "${FOLDER_NAME}"; set ODA_DRIVE_FOLDER_ID`);
  if (dryRun) return { id: '(new folder)', name: FOLDER_NAME, pending: true };
  const created = await api(`${API}/files?fields=id,name`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: FOLDER_NAME, mimeType: FOLDER_MIME, parents: [parent] }),
  });
  console.log(`created Drive folder "${created.name}" (${created.id})`);
  return created;
}

function multipart(metadata, content, contentType) {
  const boundary = `oda-sitemap-${Date.now().toString(16)}`;
  return {
    boundary,
    body: Buffer.concat([
      Buffer.from(
        `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n--${boundary}\r\nContent-Type: ${contentType}\r\n\r\n`,
      ),
      content,
      Buffer.from(`\r\n--${boundary}--\r\n`),
    ]),
  };
}

async function createFile(folderId, file, content) {
  const { boundary, body } = multipart({ name: file.name, parents: [folderId] }, content, file.type);
  return api(`${UPLOAD}/files?uploadType=multipart&fields=id,name,md5Checksum,webViewLink`, {
    method: 'POST',
    headers: { 'content-type': `multipart/related; boundary=${boundary}` },
    body,
  });
}

async function replaceContent(fileId, file, content) {
  return api(`${UPLOAD}/files/${fileId}?uploadType=media&fields=id,name,md5Checksum,webViewLink`, {
    method: 'PATCH',
    headers: { 'content-type': file.type },
    body: content,
  });
}

function inspect(name, content) {
  if (name === 'sitemap-0.xml') {
    const count = (content.toString('utf8').match(/<loc>/g) || []).length;
    if (!count) fail('sitemap-0.xml contains no <loc> entries; refusing to publish an empty map');
    return `${count} URLs`;
  }
  if (name === 'sitemap.xml') {
    const text = content.toString('utf8');
    if (!text.includes('<sitemapindex')) fail('sitemap.xml is not a sitemap index; refusing to publish');
    const target = text.match(/<loc>([^<]+)<\/loc>/)?.[1] || '?';
    return `index → ${target}`;
  }
  if (name === 'robots.txt') {
    const text = content.toString('utf8');
    if (!/^Sitemap:\s*https?:\/\//im.test(text)) {
      console.warn('sitemap:drive: warning: robots.txt has no Sitemap: line');
    }
    return 'robots directives';
  }
  return `${content.length} bytes`;
}

const credentials = await loadCredentials();
token = await accessToken(credentials);
const identity = await driveIdentity();
console.log(`account: ${identity.emailAddress}${identity.displayName ? ` (${identity.displayName})` : ''}`);
console.log(`credentials: ${credentials.source}`);
console.log(`build: ${BUILD_DIR}${dryRun ? '  [dry run]' : ''}`);

const folder = await ensureFolder('root');
console.log(`folder: ${folder.name} (${folder.id})`);

const existing = folder.pending
  ? new Map()
  : new Map(
      (
        await api(
          `${API}/files?q=${encodeURIComponent(`'${folder.id}' in parents and trashed = false`)}&fields=files(id,name,md5Checksum,size)&pageSize=100`,
        )
      ).files.map((entry) => [entry.name, entry]),
    );

let uploaded = 0;
let skipped = 0;
for (const file of FILES) {
  const path = join(BUILD_DIR, file.name);
  let content;
  try {
    content = await readFile(path);
  } catch {
    if (file.required) fail(`missing ${path}; run npm run build first`);
    console.log(`${file.name}: not in build, skipped`);
    continue;
  }
  if (!(await stat(path)).size) fail(`${path} is empty`);
  const digest = createHash('md5').update(content).digest('hex');
  const summary = inspect(file.name, content);
  const remote = existing.get(file.name);
  if (remote && remote.md5Checksum === digest && !force) {
    console.log(`${file.name}: unchanged (${summary})`);
    skipped += 1;
    continue;
  }
  if (dryRun) {
    console.log(`${file.name}: would ${remote ? 'update' : 'create'} (${summary})`);
    uploaded += 1;
    continue;
  }
  const result = remote
    ? await replaceContent(remote.id, file, content)
    : await createFile(folder.id, file, content);
  console.log(
    `${file.name}: ${remote ? 'updated' : 'created'} (${summary}) ${result.webViewLink || ''}`.trimEnd(),
  );
  uploaded += 1;
}

console.log(
  dryRun
    ? `dry run: ${uploaded} file(s) would change, ${skipped} unchanged`
    : `done: ${uploaded} file(s) written, ${skipped} unchanged`,
);
