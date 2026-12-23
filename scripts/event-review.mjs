import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadSiteModule } from './site-data.mjs';

const reviews = JSON.parse(
  await readFile(new URL('../src/data/event-reviews.json', import.meta.url), 'utf8'),
);

export async function verifyEventReviews({ id, htmlByPath } = {}) {
  const { catalogue, publicHeroVisuals } = await loadSiteModule('src/data/catalogue.ts');
  const { caseUrl, pages, workUrl, programmeUrl } = await loadSiteModule('src/lib/routes.ts');
  const { selectHomepageEvents } = await loadSiteModule('src/lib/site-stats.ts');
  const homepage = selectHomepageEvents(catalogue.cases);
  const entries = id ? [[id, reviews[id]]] : Object.entries(reviews);

  for (const [eventId, review] of entries) {
    const require = (condition, message) => {
      if (!condition) throw new Error(`Event review ${eventId}: ${message}`);
    };
    require(review, 'missing editorial decisions in event-reviews.json');
    const event = catalogue.cases.find((item) => item.id === eventId);
    require(event?.detailPage, 'missing PUBLIC event or detail page');
    require(review.notes?.trim() && typeof review.homepage === 'boolean', 'record editorial decisions');
    const actualWorks = new Set([event.work, ...(event.relatedWorks ?? [])].filter(Boolean));
    const reviewedWorks = Object.keys(review.works);
    const linkedProgrammes = new Set([event.programme, ...(event.relatedProgrammes ?? [])].filter(Boolean));
    for (const id of linkedProgrammes)
      require(catalogue.programmes
        .find((item) => item.id === id)
        ?.cases.includes(eventId), `missing reverse programme history on ${id}`);
    require(actualWorks.size === reviewedWorks.length &&
      reviewedWorks.every((workId) =>
        actualWorks.has(workId),
      ), 'review decisions must cover all linked PUBLIC works');
    require(homepage.some((item) => item.id === eventId) ===
      review.homepage, 'unexpected homepage chronology');
    const actualHero = publicHeroVisuals.filter((clip) => event.media.includes(clip.mediaId));
    require(actualHero.length === review.heroVideos.length &&
      review.heroVideos.every((mediaId) =>
        actualHero.some((clip) => clip.mediaId === mediaId),
      ), 'unexpected event video selection in the public hero library');
    if (review.finalGalleryItem)
      require(event.storyMedia?.at(-1) ===
        review.finalGalleryItem, 'unexpected last item in the final gallery');
    for (const [workId, decision] of Object.entries(review.works)) {
      require(['unchanged', 'updated'].includes(decision.card), `${workId} needs a card decision`);
      const work = catalogue.works.find((item) => item.id === workId);
      require(work?.cases.includes(eventId) === decision.history, `unexpected history on ${workId}`);
      const selected = (event.workSelections ?? [])
        .filter((item) => item.workId === workId)
        .flatMap((item) => item.media);
      require(selected.length === decision.gallery.length &&
        selected.every(
          (mediaId, index) => mediaId === decision.gallery[index],
        ), `unexpected gallery selection for ${workId}`);
    }

    for (const lang of ['ru', 'en']) {
      const path = caseUrl(lang, eventId);
      require(pages.some(
        (page) => page.kind === 'case' && page.path === path,
      ), `missing ${lang} event route`);
      if (!htmlByPath) continue;
      const eventMarker = `data-case-id="${eventId}"`;
      require(htmlByPath.has(path), `missing ${path} in the build`);
      require(htmlByPath.get(`/${lang}/cases/`)?.includes(eventMarker), `missing in ${lang} event registry`);
      for (const id of linkedProgrammes) {
        const programmePath = programmeUrl(lang, id);
        require(htmlByPath
          .get(programmePath)
          ?.includes(eventMarker), `missing ${lang} programme context on ${id}`);
        require(htmlByPath
          .get(path)
          ?.includes(`href="${programmePath}"`), `missing ${lang} event link to programme ${id}`);
      }
      const home = htmlByPath.get(`/${lang}/`);
      require(home?.includes(eventMarker) === review.homepage, `unexpected ${lang} homepage chronology`);
      for (const mediaId of review.heroVideos)
        require(home?.includes(`data-media-id="${mediaId}"`), `missing ${mediaId} in ${lang} home hero`);
      for (const [workId, decision] of Object.entries(review.works)) {
        const workHtml = htmlByPath.get(workUrl(lang, workId));
        require(workHtml &&
          workHtml.includes(eventMarker) === decision.history, `unexpected ${lang} history on ${workId}`);
        for (const mediaId of decision.gallery)
          require(workHtml.includes(`data-media-id="${mediaId}"`), `missing ${mediaId} on ${lang} ${workId}`);
      }
    }
  }
  console.log(`Editorial decisions verified for ${entries.map(([eventId]) => eventId).join(', ')}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [, , id, extra] = process.argv;
  if (!id || extra) throw new Error('Usage: npm run event:check -- EVENT-ID');
  await verifyEventReviews({ id });
}
