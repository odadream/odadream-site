import type { CaseEvent, Localized, OrganizationRole } from './site';
import type { EditorialSection, SourceReference } from './editorial';
import { sourceSnapshots } from './editorial';
import { educationEventRefs } from './additional-programmes';

export interface CaseDetail {
  /** Curated page selection; archival media ownership remains intact. First item is the cover. */
  presentationMedia?: string[];
  coverMedia?: string;
  storyMedia?: string[];
  story: EditorialSection[];
  organizationRoles: { organizationId: string; role: OrganizationRole; description: Localized }[];
  contextParagraphs?: Localized[];
  participants: {
    name: Localized;
    role: Localized;
    affiliation?: { title: Localized; href: string };
    quote?: Localized;
  }[];
  limitations: Localized[];
  sourceRefs: SourceReference[];
}
const l = (ru: string, en: string): Localized => ({ ru, en });
const refs = (...files: string[]) => files.map((file) => sourceSnapshots[file]);
const section = (id: string, ru: string, en: string, bodyRu: string, bodyEn: string): EditorialSection => ({
  id,
  title: l(ru, en),
  body: l(bodyRu, bodyEn),
});
const org = (organizationId: string, role: OrganizationRole, ru: string, en: string) => ({
  organizationId,
  role,
  description: l(ru, en),
});

export const caseDetails: Record<string, CaseDetail> = {
  'tsiolkovsky-2026': {
    presentationMedia: [
      'archive-interference-interference-2026-poster',
      'archive-interference-interference-2026-05',
      'archive-interference-interference-2026-06',
      'archive-interference-interference-2026-07',
    ],
    story: [
      {
        ...section(
          'festival',
          'XIV «Циолковский фест» · «Горизонты»',
          '14th Tsiolkovsky Fest · Horizons',
          'Фестиваль современного искусства проходил в Калуге 16–23 мая 2026 года. Тема «Горизонты» объединяла современный танец, новые медиа, музыку и театр; программа исследовала пересечение науки, искусства и воображения. Премьера «Интерференции реальностей» состоялась 16 мая 2026 года в день открытия фестиваля. В официальной программе показ обозначен как нейроспектакль-импровизация: 19:00, зал-трансформер Инновационного культурного центра. ODA.dream участвовала в совместной постановке с Инновационным театром балета.',
          'The contemporary art festival took place in Kaluga on 16–23 May 2026. Its Horizons theme brought together contemporary dance, new media, music and theatre, exploring connections between science, art and imagination. Interference of Realities premiered on 16 May 2026, the festival’s opening day. The official programme lists a neuroperformance-improvisation at 19:00 in the Innovation Cultural Centre’s transformer hall. ODA.dream contributed to the co-production with Innovation Ballet Theatre.',
        ),
        links: [
          {
            id: 'tsiolkovsky-official-2026',
            title: l('Сайт фестиваля и программа 2026 года', 'Festival website and 2026 programme'),
            href: 'https://t-fest.online/',
            kind: 'article',
          },
        ],
      },
      section(
        'audience',
        'Как зрители сочиняли сцену',
        'How the audience made a scene',
        'На премьере зрители сочиняли историю по очереди: один давал начало, двое подхватывали, четвёртый придумывал финал. Как в игре, где участники по частям рисуют одну фигуру, история складывалась на месте. Зрители задавали не только сюжет, но и цвет, музыку, роли и число действующих лиц. Сцену создавали вместе, а не выбирали из готовых вариантов.',
        'At the premiere, four spectators built a story in turns: one started it, two carried it forward and the fourth supplied an ending. Like a drawing game where each person adds one part of a figure, the story took shape on the spot. The audience chose not only the plot but also the colour, the music, the roles and how many characters would appear. They made the scene together rather than picking from a menu.',
      ),
      {
        ...section(
          'camera-loop',
          'Коридор реальности',
          'A corridor of realities',
          'Отправной точкой был цифровой двойник. Что, если он не копирует происходящее, а интерпретирует его и предсказывает следующий момент? ИИ рассматривали как способ воплотить эту идею, но на премьере его не использовали. Виртуальная сцена всё равно расходилась с танцем из-за неточностей трекинга. Вместо того чтобы скрывать расхождение, мы сделали его частью спектакля: зритель видит обе версии событий одновременно и сам ищет между ними сходства и различия. На задний экран выводили не только виртуальную сцену, но и живое видео. Когда в кадр камеры попадал сам экран, изображение повторялось внутри себя. К танцу и его виртуальной версии добавлялся коридор вложенных отражений: камера показывала сцену, на которой уже было её собственное изображение.',
          'The starting point was a digital twin. What if it did not simply copy what happened, but interpreted it and anticipated what might happen next? We considered using AI to explore that idea, but did not use it at the premiere. Tracking inaccuracies still made the virtual stage diverge from the dance. Rather than hide the mismatch, we made it part of the performance: the audience sees both versions at once and looks for what they share and where they differ. The rear screen showed not only the virtual stage but also a live camera feed. When the camera caught the screen itself, the image repeated inside itself. Alongside the dance and its virtual counterpart, a corridor of nested images appeared: the camera showed a stage already carrying its own image.',
        ),
        links: [
          {
            id: 'interference-project-site',
            title: l(
              'Запись, концепция и команда · interference.odadream.art',
              'Recording, concept and team · interference.odadream.art',
            ),
            href: 'https://interference.odadream.art/',
            kind: 'article',
          },
        ],
      },
    ],
    organizationRoles: [
      org('ikc', 'venue', 'Площадка премьеры в Калуге.', 'Premiere venue in Kaluga.'),
      org(
        'itb',
        'co-producer',
        'Совместная постановка и труппа исполнителей.',
        'Co-production and performing company.',
      ),
      org(
        'neiry',
        'technology',
        'Технологический партнёр этой постановки.',
        'Technology partner for this production.',
      ),
    ],
    participants: [
      {
        name: l('Анна Сенатова', 'Anna Senatova'),
        role: l(
          'Художественный руководитель фестиваля и постановки.',
          'Artistic director of the festival and the production.',
        ),
      },
    ],
    limitations: [],
    sourceRefs: refs('event-tsiolkovsky-2026.md', 'interference.md'),
  },
  'tsiolkovsky-2025': {
    story: [
      section(
        'presentation',
        'Закрывающая лаборатория',
        'Closing laboratory',
        '22 мая 2025 года «Проект Шрёдингер» завершил программу фестиваля Циолковского в ИКЦ Калуги. Открытая лаборатория-спектакль вовлекала зрителей в сценическую работу с нейроинтерфейсами и пульсовыми датчиками. Устройства переходили между участниками и танцорами; технический контур раскрывался внутри драматургии.',
        'On 22 May 2025, Project Schrödinger closed the Tsiolkovsky festival programme at Kaluga’s Innovation Cultural Centre. The open laboratory performance involved spectators in stage work with neurointerfaces and pulse sensors. Devices passed between participants and dancers, and the technical system was revealed within the dramaturgy.',
      ),
      section(
        'participation',
        'Приглашение и со-постановка',
        'Invitation and co-staging',
        'Показ состоялся по приглашению Анны Сенатовой в совместной постановке с Инновационным театром балета. ODA.dream обеспечивала художественно-технологическую систему и ведение лаборатории. В этой конфигурации использовались четыре ЭЭГ-канала и четыре пульсоканала.',
        'The presentation followed an invitation from Anna Senatova and was co-staged with Innovation Ballet Theatre. ODA.dream provided the artistic and technological system and laboratory facilitation. This configuration used four EEG channels and four pulse channels.',
      ),
    ],
    organizationRoles: [
      org('ikc', 'venue', 'Площадка фестивальной лаборатории.', 'Festival laboratory venue.'),
      org('itb', 'co-producer', 'Со-постановка и исполнение.', 'Co-staging and performance.'),
    ],
    participants: [
      {
        name: l('Анна Сенатова', 'Anna Senatova'),
        role: l('Приглашение к участию в фестивале.', 'Invitation to take part in the festival.'),
      },
    ],
    limitations: [
      l('Сейчас спектакль не входит в репертуар.', 'The performance is currently outside the repertoire.'),
    ],
    sourceRefs: refs('event-tsiolkovsky-2025.md', 'schrodinger.md'),
  },
  'dano-2025': {
    story: [
      section(
        'commission',
        'Событийная адаптация игры',
        'An event adaptation of the game',
        '17 декабря 2025 года на олимпиаде DANO в Москве была представлена версия «Парадокса Успеха» для «ЭкоНивы». Два игрока управляли общим виртуальным объектом через игровой контур ЭЭГ. Историческое название «Нейробитва» в архиве относится к той же работе.',
        'On 17 December 2025, a version of Paradox of Success for EkoNiva was presented at the DANO Olympiad in Moscow. Two players controlled a shared virtual object through an EEG game system. The archival Neurobattle name refers to the same work.',
      ),
      section(
        'roles',
        'Заказчик и организаторы',
        'Client and organisers',
        '«ЭкоНива» выступила заказчиком интерактивной программы, НИУ ВШЭ и Т-Банк — организаторами олимпиады. Для события студия подготовила адаптацию игры.',
        'EkoNiva commissioned the interactive programme; HSE University and T-Bank organised the Olympiad. The studio prepared a game adaptation for the event.',
      ),
    ],
    organizationRoles: [
      org(
        'ekoniva',
        'client',
        'Заказчик интерактивного формата на событии.',
        'Client for the event’s interactive format.',
      ),
      org('hse', 'organizer', 'Организатор олимпиады.', 'Olympiad organiser.'),
      org('tbank', 'organizer', 'Организатор олимпиады.', 'Olympiad organiser.'),
    ],
    participants: [],
    limitations: [l('Показ состоялся в Москве.', 'The presentation took place in Moscow.')],
    sourceRefs: refs('event-dano-ekoniva-2025.md', 'neurobattle.md'),
  },
  'byob-2026': {
    story: [
      section(
        'presentation',
        'MindShow в проекционной среде',
        'MindShow in a projection setting',
        '28 февраля 2026 года MindShow вновь показана на BYOB в Москве. Архив описывает приглашённое участие и обновлённую программно-техническую конфигурацию. Проекционная культура фестиваля соединяет живую аудиторию с генеративным изображением; Нейромандала составляет основу художественной системы.',
        'On 28 February 2026, MindShow returned to BYOB in Moscow. The archive describes an invited contribution with an updated software and technical configuration. The festival’s projection culture connects a live audience with generative imagery; Neuromandala underpins the artistic system.',
      ),
      section(
        'versions',
        'Продолжение фестивальной линии',
        'Continuing the festival trajectory',
        'После участий в BYOB 2019 и 2020 студия вернулась на фестиваль с новой версией MindShow. Развитие визуального языка и технической системы продолжает историю раннего MindGrid.',
        'Following its BYOB appearances in 2019 and 2020, the studio returned with a new version of MindShow. Its visual language and technical system continue the development of the early MindGrid.',
      ),
    ],
    organizationRoles: [],
    participants: [
      {
        name: l('Екатерина Калашникова', 'Ekaterina Kalashnikova'),
        role: l('Организатор BYOB.', 'BYOB organiser.'),
      },
    ],
    limitations: [
      l(
        'Показ состоялся в Москве 28 февраля 2026 года.',
        'The presentation took place in Moscow on 28 February 2026.',
      ),
    ],
    sourceRefs: refs('event-byob-2026.md', 'org-kalashnikova.md', 'mindshow.md'),
  },
};

export const historicalEvents: CaseEvent[] = [
  {
    id: 'portal-2025',
    dateMeaning: 'event-window',
    participationStatus: 'held',
    context: 'public',
    legacyId: 'event-portal-2025',
    slug: 'portal-2025',
    title: l('MindShow · Портал 2030–2050', 'MindShow · Portal 2030–2050'),
    summary: l(
      'Участие MindShow в конкурсе медиаарта «Виджеинг» Портала 2030–2050.',
      'MindShow in the VJ media-art competition at Portal 2030–2050.',
    ),
    date: '2025-09-05',
    dateEnd: '2025-09-14',
    datePrecision: 'day',
    detailPage: false,
    featuredOnHome: false,
    type: 'presentation',
    place: l('Москва · площадка уточняется', 'Moscow · venue unconfirmed'),
    role: l('Работа на конкурсе медиаарта «Виджеинг».', 'Work in the VJ media-art competition.'),
    work: 'mindshow',
    organizations: ['moscow2030'],
    evidence: [],
    media: [],
    story: [],
    participants: [],
    organizationRoles: [
      org(
        'moscow2030',
        'organizer',
        'Организационный контекст конкурса.',
        'Organisational context for the competition.',
      ),
    ],
    limitations: [],
    sourceRefs: refs('event-portal-2025.md', 'proof-award-portal-visioning.md', 'hub-letters.md'),
    source: 'src/content/event-portal-2025.md; proof-award-portal-visioning.md',
    publication: 'published',
    eventLinks: [
      {
        href: 'https://t.me/s/tau_place?before=418',
        title: l('Даты световой программы конкурса', 'Light programme dates'),
      },
      {
        href: 'https://incrussia.ru/pnews/spetsialisty-po-tsifrovomu-iskusstvu-o-portale-2030-2050-takoe-meropriyatie-sotsialnyj-lift-dlya-molodyh-komand/',
        title: l('Итоги конкурса по виджеингу', 'VJ competition results'),
      },
    ],
  },
  {
    id: 'wildmint-2025',
    dateMeaning: 'event-window',
    participationStatus: 'held',
    context: 'public',
    legacyId: 'event-myata-2025',
    slug: 'wildmint-2025',
    title: l('Нейромандала · Дикая Мята', 'Neuromandala · Wild Mint'),
    summary: l(
      'Лекция и перформанс Нейромандалы на фестивале «Дикая Мята».',
      'A Neuromandala lecture and performance at the Wild Mint festival.',
    ),
    date: '2025-06-13',
    dateEnd: '2025-06-15',
    datePrecision: 'day',
    detailPage: false,
    featuredOnHome: false,
    type: 'presentation',
    place: l('Фестиваль «Дикая Мята» · место уточняется', 'Wild Mint festival · location unconfirmed'),
    role: l('Приглашённые лекция и перформанс.', 'Invited lecture and performance.'),
    method: 'neuromandala',
    relatedProgrammes: ['beautiful-brain'],
    organizations: ['wildmint'],
    evidence: [],
    media: [],
    story: [],
    participants: [],
    organizationRoles: [
      org(
        'wildmint',
        'organizer',
        'Фестивальный контекст участия.',
        'Festival context for the contribution.',
      ),
    ],
    limitations: [
      l(
        'Лекция и перформанс входили в программу фестиваля 13–15 июня 2025 года.',
        'The lecture and performance were part of the festival programme on 13–15 June 2025.',
      ),
    ],
    sourceRefs: [
      ...refs('event-myata-2025.md', 'proof-let-wildmint.md', 'hub-letters.md'),
      ...educationEventRefs.beautiful,
    ],
    source: 'src/content/event-myata-2025.md; proof-let-wildmint.md',
    publication: 'published',
    eventLinks: [
      { href: 'https://t.me/s/mintmusicfest/5230', title: l('Программа фестиваля', 'Festival programme') },
    ],
  },
  {
    id: 'cipr-2026',
    dateMeaning: 'event-window',
    participationStatus: 'invited',
    context: 'public',
    legacyId: 'event-cipr-mindshow-2026',
    slug: 'cipr-2026',
    title: l('MindShow · TechFriendly / ЦИПР', 'MindShow · TechFriendly / CIPR'),
    summary: l(
      'Приглашённое участие в программе TechFriendly в контексте форума ЦИПР.',
      'An invited contribution to TechFriendly in the context of the CIPR forum.',
    ),
    date: '2026-05-22',
    datePrecision: 'day',
    detailPage: false,
    featuredOnHome: false,
    type: 'presentation',
    place: l('Нижний Новгород', 'Nizhny Novgorod'),
    role: l(
      'Приглашение к совместному выступлению со студией Ashram и Натали Осман.',
      'An invitation for a joint appearance with Ashram Studio and Natali Osman.',
    ),
    work: 'mindshow',
    organizations: ['cipr', 'ashram'],
    evidence: [],
    media: [],
    story: [],
    participants: [],
    organizationRoles: [
      org(
        'cipr',
        'venue',
        'Контекст форума; отдельный адрес площадки не приведён.',
        'Forum context; no separate venue address is supplied.',
      ),
      org(
        'ashram',
        'client',
        'Совместное выступление со студией ODA.dream.',
        'A joint presentation with ODA.dream.',
      ),
    ],
    limitations: [
      l(
        'В программе 22 мая Далер Арабов указан в сессии Human OS с Натальей Османн. Отдельный показ MindShow не подтверждён.',
        'The 22 May programme lists Daler Arabov in the Human OS session with Nataly Osmann. A separate MindShow presentation is not confirmed.',
      ),
    ],
    sourceRefs: refs('event-cipr-mindshow-2026.md', 'proof-tst-cipr-techfriendly.md', 'org-ashram.md'),
    source: 'src/content/event-cipr-mindshow-2026.md; proof-tst-cipr-techfriendly.md',
    publication: 'published',
    eventLinks: [
      {
        href: 'https://techfriendly.cipr.ru/schedule/',
        title: l('Программа «Тех-Френдли Викенда»', 'TechFriendly Weekend programme'),
      },
    ],
  },
];
