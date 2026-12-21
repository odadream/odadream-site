import type { WorkDocument } from './work-details';
import type { Rights, Localized } from './site';
import type { SourceReference } from './editorial';
import { sourceSnapshots } from './editorial';
import { documentPages } from '../lib/prepared-media';
const refs = (...files: string[]) => files.map((file) => sourceSnapshots[file]);

export type DocumentMetadata = Pick<
  WorkDocument,
  'id' | 'title' | 'description' | 'year' | 'language' | 'pages' | 'bytes' | 'pageImages' | 'originalAccess'
> & { href?: string; downloadLabel?: Localized };
export interface ReferenceDocument extends DocumentMetadata {
  href: string;
  kind: 'technical-overview' | 'cv' | 'duo-cv' | 'legal';
  personId?: string;
  owner: { kind: 'cooperation' | 'studio'; id: string };
  requiredConfigurations: string[];
  requiredEducationOverview?: boolean;
  requiredPeople: string[];
  requiredWorks?: string[];
  requiredCases?: string[];
  asOf: string;
  rights: Rights;
  sha256: string;
  contentFingerprint: string;
  sourceRefs: SourceReference[];
  source: string;
}

// Prepared from the same typed editorial facts as the HTML. Publication follows
// the owner and all dependencies; authorship of this overview does not publish them.
const documentRecords: ReferenceDocument[] = [
  {
    id: 'oda-dream-duo-cv-ru',
    kind: 'duo-cv',
    owner: { kind: 'studio', id: 'studio' },
    title: { ru: 'CV художественного дуэта ODA.dream', en: 'ODA.dream artist duo CV' },
    description: {
      ru: 'Выставки, награды, резиденции и профессиональный опыт Ольги и Далера Арабовых.',
      en: 'Exhibitions, awards, residencies and professional credits of Olga and Daler Arabov.',
    },
    href: '/documents/oda-dream-duo-cv-ru.pdf',
    downloadLabel: { ru: 'Скачать CV дуэта · PDF', en: 'Download the duo CV · PDF' },
    year: 2026,
    language: 'ru',
    pages: 1,
    bytes: 74643,
    asOf: '2026-12-06',
    rights: 'cleared',
    originalAccess: 'public',
    requiredPeople: ['olga', 'daler'],
    requiredConfigurations: [],
    requiredCases: ['zaryadye-truth-2026', 'festtech-2026', 'mipt-2025', 'frequencies-2025', 'metro-2024'],
    sha256: 'be7bb41ad3c73177819cb2a9ed78826d6c30ead36a3983567cef0f860b2e04f1',
    contentFingerprint: 'be7bb41ad3c73177819cb2a9ed78826d6c30ead36a3983567cef0f860b2e04f1',
    sourceRefs: refs('studio-credits-2026-12-06.md'),
    source: 'Studio editorial export reviewed 2026-12-06; not generated from the personal CVs.',
  },
  {
    id: 'oda-dream-duo-cv-en',
    kind: 'duo-cv',
    owner: { kind: 'studio', id: 'studio' },
    title: { ru: 'CV художественного дуэта ODA.dream', en: 'ODA.dream artist duo CV' },
    description: {
      ru: 'Выставки, награды, резиденции и профессиональный опыт Ольги и Далера Арабовых.',
      en: 'Exhibitions, awards, residencies and professional credits of Olga and Daler Arabov.',
    },
    href: '/documents/oda-dream-duo-cv-en.pdf',
    downloadLabel: { ru: 'Скачать CV дуэта · PDF', en: 'Download the duo CV · PDF' },
    year: 2026,
    language: 'en',
    pages: 1,
    bytes: 66977,
    asOf: '2026-12-06',
    rights: 'cleared',
    originalAccess: 'public',
    requiredPeople: ['olga', 'daler'],
    requiredConfigurations: [],
    requiredCases: ['zaryadye-truth-2026', 'festtech-2026', 'mipt-2025', 'frequencies-2025', 'metro-2024'],
    sha256: 'f4a55920d10de0a498195bfbd7ce02cfb9a3fefd8d237d4d28d786bba22cb4c1',
    contentFingerprint: 'f4a55920d10de0a498195bfbd7ce02cfb9a3fefd8d237d4d28d786bba22cb4c1',
    sourceRefs: refs('studio-credits-2026-12-06.md'),
    source: 'Studio editorial export reviewed 2026-12-06; not generated from the personal CVs.',
  },
  {
    id: 'trademark-1237624',
    kind: 'legal',
    owner: { kind: 'studio', id: 'studio' },
    title: {
      ru: 'Свидетельство на товарный знак №1237624',
      en: 'Trademark registration certificate No. 1237624',
    },
    description: {
      ru: 'Знак «odadream», правообладатель — Далер Арабов. Приоритет: 25 февраля 2026 года; регистрация: 2 июля 2026 года; срок действия: до 25 февраля 2036 года. Публичная копия с удалённым адресом регистрации.',
      en: 'The odadream mark, owned by Daler Arabov. Priority: 25 February 2026; registration: 2 July 2026; expiry: 25 February 2036. Public copy with the registration address removed.',
    },
    downloadLabel: { ru: 'PDF со скрытым адресом', en: 'PDF with address removed' },
    href: '/documents/oda-dream-trademark-1237624-redacted.pdf',
    year: 2026,
    language: 'ru',
    pages: 1,
    bytes: 669399,
    rights: 'cleared',
    originalAccess: 'public',
    sha256: '45ed6cfb314e3e42551cd0943e190042f1f74149ad8114df67eb8e96c9cd7333',
    contentFingerprint: '45ed6cfb314e3e42551cd0943e190042f1f74149ad8114df67eb8e96c9cd7333',
    sourceRefs: [
      {
        file: 'OwnerRecognition/Товарный знак/1237624.eod.pdf',
        sha256: '2b21a9912fcc004f7744374d5f8e7eb3a1ad3a6aebe66457090a3d9c4e1c94fd',
        snapshot: '2026-10-16',
      },
    ],
    source:
      'Owner-provided certificate; public raster-only derivative with irreversible address removal, inspected 2026-10-16.',
    asOf: '2026-10-16',
    requiredConfigurations: [],
    requiredPeople: ['daler'],
  },
  {
    id: 'technical-overview-ru',
    kind: 'technical-overview',
    owner: {
      kind: 'cooperation',
      id: 'cooperation',
    },
    title: {
      ru: 'Технический обзор ODA.dream',
      en: 'ODA.dream technical overview',
    },
    description: {
      ru: 'Обзор трёх вариантов участия: базовые параметры, задачи студии и площадки, данные для подготовки предложения. Версия от 9 декабря 2026 года.',
      en: 'An overview of three participation options: baseline parameters, studio and venue responsibilities, and information for preparing a proposal. Version dated 9 December 2026.',
    },
    href: '/documents/oda-dream-technical-overview-ru.pdf',
    year: 2026,
    language: 'ru',
    pages: 2,
    bytes: 28659,
    requiredConfigurations: ['mindshow-installation', 'neurobattle-game'],
    requiredEducationOverview: true,
    requiredPeople: [],
    asOf: '2026-11-06',
    rights: 'cleared',
    sha256: '3492f43ad0eb21170ff46b5c2eeffe99286abe5b5a3282a1c4c4924052e436ed',
    contentFingerprint: 'bb0e5ad4c9bd2c47f01b3fc8b1c221f05c9c690703627cbfb0d4e11d17ea7c28',
    sourceRefs: refs(
      'mindshow.md',
      'hub-host-events.md',
      'hub-collab.md',
      'neurobattle.md',
      'hub-lectures.md',
      'hub-education.md',
      'hub-institutions.md',
      'hub-galleries.md',
      'hub-event-agencies.md',
      'hub-business.md',
      'hub-creators.md',
    ),
    source:
      'Typed V2 format conditions and cooperation scope; source snapshots recorded in sourceRefs. Authored overview, 2026-10-06.',
  },
  {
    id: 'technical-overview-en',
    kind: 'technical-overview',
    owner: {
      kind: 'cooperation',
      id: 'cooperation',
    },
    title: {
      ru: 'Технический обзор ODA.dream',
      en: 'ODA.dream technical overview',
    },
    description: {
      ru: 'Обзор трёх вариантов участия: базовые параметры, задачи студии и площадки, данные для подготовки предложения. Версия от 9 декабря 2026 года.',
      en: 'An overview of three participation options: baseline parameters, studio and venue responsibilities, and information for preparing a proposal. Version dated 9 December 2026.',
    },
    href: '/documents/oda-dream-technical-overview-en.pdf',
    year: 2026,
    language: 'en',
    pages: 2,
    bytes: 23194,
    requiredConfigurations: ['mindshow-installation', 'neurobattle-game'],
    requiredEducationOverview: true,
    requiredPeople: [],
    asOf: '2026-11-06',
    rights: 'cleared',
    sha256: '666be8adac06ae2542eee949a59e80a9d5a7fc22fac49eade24c08af9a0f7320',
    contentFingerprint: 'bb0e5ad4c9bd2c47f01b3fc8b1c221f05c9c690703627cbfb0d4e11d17ea7c28',
    sourceRefs: refs(
      'mindshow.md',
      'hub-host-events.md',
      'hub-collab.md',
      'neurobattle.md',
      'hub-lectures.md',
      'hub-education.md',
      'hub-institutions.md',
      'hub-galleries.md',
      'hub-event-agencies.md',
      'hub-business.md',
      'hub-creators.md',
    ),
    source:
      'Typed V2 format conditions and cooperation scope; source snapshots recorded in sourceRefs. Authored overview, 2026-10-06.',
  },

  {
    id: 'cv-olga-ru',
    kind: 'cv',
    personId: 'olga',
    owner: {
      kind: 'studio',
      id: 'studio',
    },
    requiredPeople: ['olga'],
    requiredConfigurations: [],
    requiredWorks: ['mindshow', 'neurobattle', 'interference'],
    requiredCases: ['tsiolkovsky-2026', 'cipr-2026'],
    asOf: '2026-12-09',
    language: 'ru',
    title: {
      ru: 'CV · Ольга Арабова',
      en: 'CV · Olga Arabova',
    },
    description: {
      ru: 'Биография, образование и профессиональный опыт, выбранные проекты и события студии. Версия от 9 декабря 2026.',
      en: 'Biography, education and professional background, selected studio projects and engagements. Version dated 9 December 2026.',
    },
    href: '/documents/oda-dream-cv-olga-ru.pdf',
    year: 2026,
    pages: 1,
    bytes: 26041,
    rights: 'cleared',
    sha256: 'cc5477467ce8b8264cb558a6cc27b70d5b5d15e2368cffbcbe7894f544ffdd99',
    contentFingerprint: '252be34674557ab233d11fc8e04adce5cfdc16c2d09e2fd1314d317ab0524c25',
    sourceRefs: refs(
      'hub-cv.md',
      'Olga_Arabova_CV.md',
      'interference.md',
      'schrodinger.md',
      'mindshow.md',
      'neurobattle.md',
      'event-tsiolkovsky-2026.md',
      'event-cipr-mindshow-2026.md',
      'proof-tst-cipr-techfriendly.md',
      'org-ashram.md',
    ),
    source:
      'Curated V2 biography and selected studio projects; owner-provided CYENS profile snapshot recorded in sourceRefs. Current CV export, 2026-10-06.',
  },
  {
    id: 'cv-olga-en',
    kind: 'cv',
    personId: 'olga',
    owner: {
      kind: 'studio',
      id: 'studio',
    },
    requiredPeople: ['olga'],
    requiredConfigurations: [],
    requiredWorks: ['mindshow', 'neurobattle', 'interference'],
    requiredCases: ['tsiolkovsky-2026', 'cipr-2026'],
    asOf: '2026-12-09',
    language: 'en',
    title: {
      ru: 'CV · Ольга Арабова',
      en: 'CV · Olga Arabova',
    },
    description: {
      ru: 'Биография, образование и профессиональный опыт, выбранные проекты и события студии. Версия от 9 декабря 2026.',
      en: 'Biography, education and professional background, selected studio projects and engagements. Version dated 9 December 2026.',
    },
    href: '/documents/oda-dream-cv-olga-en.pdf',
    year: 2026,
    pages: 1,
    bytes: 21299,
    rights: 'cleared',
    sha256: '58865a314f3e0c98d9f58cfbe88fb0fe0000e1ad1dccb33009447285a3bb9b69',
    contentFingerprint: '252be34674557ab233d11fc8e04adce5cfdc16c2d09e2fd1314d317ab0524c25',
    sourceRefs: refs(
      'hub-cv.md',
      'Olga_Arabova_CV.md',
      'interference.md',
      'schrodinger.md',
      'mindshow.md',
      'neurobattle.md',
      'event-tsiolkovsky-2026.md',
      'event-cipr-mindshow-2026.md',
      'proof-tst-cipr-techfriendly.md',
      'org-ashram.md',
    ),
    source:
      'Curated V2 biography and selected studio projects; owner-provided CYENS profile snapshot recorded in sourceRefs. Current CV export, 2026-10-06.',
  },
  {
    id: 'cv-daler-ru',
    kind: 'cv',
    personId: 'daler',
    owner: {
      kind: 'studio',
      id: 'studio',
    },
    requiredPeople: ['daler'],
    requiredConfigurations: [],
    requiredWorks: ['mindshow', 'neurobattle', 'interference'],
    requiredCases: ['tsiolkovsky-2026', 'cipr-2026'],
    asOf: '2026-12-09',
    language: 'ru',
    title: {
      ru: 'CV · Далер Арабов',
      en: 'CV · Daler Arabov',
    },
    description: {
      ru: 'Биография, образование и профессиональный опыт, выбранные проекты и события студии. Версия от 9 декабря 2026.',
      en: 'Biography, education and professional background, selected studio projects and engagements. Version dated 9 December 2026.',
    },
    href: '/documents/oda-dream-cv-daler-ru.pdf',
    year: 2026,
    pages: 1,
    bytes: 26645,
    rights: 'cleared',
    sha256: '7295ede270fba18d6f852f6482de2e581570646a63527839ec8ea4a4418fe584',
    contentFingerprint: '86ae0cb50b35a71dbaf2f5754d16ee9c6e004504b7e131efc35e2143178ff89d',
    sourceRefs: refs(
      'hub-cv.md',
      'Daler_Arabov_CV.md',
      'interference.md',
      'schrodinger.md',
      'mindshow.md',
      'neurobattle.md',
      'event-tsiolkovsky-2026.md',
      'event-cipr-mindshow-2026.md',
      'proof-tst-cipr-techfriendly.md',
      'org-ashram.md',
    ),
    source:
      'Curated V2 biography and selected studio projects; owner-provided CYENS profile snapshot recorded in sourceRefs. Current CV export, 2026-10-06.',
  },
  {
    id: 'cv-daler-en',
    kind: 'cv',
    personId: 'daler',
    owner: {
      kind: 'studio',
      id: 'studio',
    },
    requiredPeople: ['daler'],
    requiredConfigurations: [],
    requiredWorks: ['mindshow', 'neurobattle', 'interference'],
    requiredCases: ['tsiolkovsky-2026', 'cipr-2026'],
    asOf: '2026-12-09',
    language: 'en',
    title: {
      ru: 'CV · Далер Арабов',
      en: 'CV · Daler Arabov',
    },
    description: {
      ru: 'Биография, образование и профессиональный опыт, выбранные проекты и события студии. Версия от 9 декабря 2026.',
      en: 'Biography, education and professional background, selected studio projects and engagements. Version dated 9 December 2026.',
    },
    href: '/documents/oda-dream-cv-daler-en.pdf',
    year: 2026,
    pages: 1,
    bytes: 21693,
    rights: 'cleared',
    sha256: '47526dfc5d2c790d73082deae2650f6c3e00c28d3f7e133ff857daeb03d0c8be',
    contentFingerprint: '86ae0cb50b35a71dbaf2f5754d16ee9c6e004504b7e131efc35e2143178ff89d',
    sourceRefs: refs(
      'hub-cv.md',
      'Daler_Arabov_CV.md',
      'interference.md',
      'schrodinger.md',
      'mindshow.md',
      'neurobattle.md',
      'event-tsiolkovsky-2026.md',
      'event-cipr-mindshow-2026.md',
      'proof-tst-cipr-techfriendly.md',
      'org-ashram.md',
    ),
    source:
      'Curated V2 biography and selected studio projects; owner-provided CYENS profile snapshot recorded in sourceRefs. Current CV export, 2026-10-06.',
  },
];

export const referenceDocuments: ReferenceDocument[] = documentRecords.map((row) => ({
  ...row,
  pageImages: documentPages(row.href),
}));
