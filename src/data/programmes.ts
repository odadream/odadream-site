import { sourceSectionsFor } from './archive-source-links';
import { archiveMediaFor } from './archive-media';
import type { Localized, Publication } from './site';
import { participationDetails, sourceSnapshots, type ParticipationDetail } from './editorial';
import type { EditorialSection } from './editorial';

export interface Programme extends ParticipationDetail {
  id: string;
  legacyId?: string;
  slug: string;
  title: Localized;
  summary: Localized;
  scope: Localized;
  programmeType: 'lecture' | 'workshop' | 'laboratory';
  deliveryStatus: 'documented' | 'proposed';
  audience: Localized;
  authorsNote: Localized;
  authorIds?: string[];
  modules?: EditorialSection[];
  media: string[];
  cases: string[];
  works: string[];
  source: string;
  publication: Publication;
}

// Common educational conditions also preserve the dated overview's factual input.
// This is not a standalone programme or a public Formats record.
export const educationOverview = {
  materials: sourceSectionsFor('education', 'talk-workshop'),
  ...participationDetails['talk-workshop'],
  sourceRefs: [...participationDetails['talk-workshop'].sourceRefs, sourceSnapshots['V1_Media_Registry.ts']],
  id: 'talk-workshop',
  media: archiveMediaFor('education', 'talk-workshop'),
  legacyId: 'hub-lectures',
  slug: 'talk-workshop',
  title: { en: 'Talk or workshop', ru: 'Лекция или практикум' },
  summary: {
    en: 'A situated conversation about art, perception and neurotechnology.',
    ru: 'Разговор об искусстве, восприятии и нейротехнологиях в контексте вашей программы.',
  },
  scope: {
    en: 'Topic, duration, demonstration and recording permissions are agreed for each invitation.',
    ru: 'Тема, длительность, демонстрация и разрешения на запись согласуются для каждого приглашения.',
  },
  works: [],
  source: 'src/content/hub-collab.md',
  publication: 'published' as const,
};

const definitions = [
  {
    id: 'beautiful-brain',
    legacyId: 'beautiful-brain',
    slug: 'beautiful-about-the-brain',
    programmeType: 'lecture',
    title: {
      ru: 'Красиво про мозг',
      en: 'Beautiful About the Brain',
    },
    summary: {
      ru: 'Лекция-перформанс о восприятии с демонстрацией Нейромандалы и добровольным участием аудитории.',
      en: 'A lecture-performance on perception with a Neuromandala demonstration and voluntary audience participation.',
    },
    story: {
      ru: 'Разговор о нейронах, ритмах и творчестве соединён с демонстрацией ЭЭГ и генеративного изображения. Дуэт ведущих задаёт тему; спикер и добровольцы могут участвовать в нейровизуальной демонстрации. Источник связывает лекцию с приглашением НИУ ВШЭ в мае 2025; это конкретный контекст, а не постоянное институциональное партнёрство.',
      en: 'A conversation about neurons, rhythms and creativity meets an EEG and generative-image demonstration. Two hosts introduce the topic; the speaker and volunteers can join the neurovisual demonstration. The source links the lecture to an HSE invitation in May 2025, a specific context rather than an ongoing institutional partnership.',
    },
    topics: [
      {
        ru: 'Восприятие, внимание и творчество',
        en: 'Perception, attention and creativity',
      },
      {
        ru: 'ЭЭГ, нейроинтерфейсы и биологическая обратная связь',
        en: 'EEG, neural interfaces and biofeedback',
      },
      {
        ru: 'Наблюдение демонстрации и обсуждение опыта',
        en: 'Observing a demonstration and discussing the experience',
      },
    ],
    audience: {
      ru: 'Аудитория и адаптация определяются по задаче программы',
      en: 'The audience and any adaptations are agreed for each programme.',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'documented',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: [],
    cases: [],
    works: [],
    source: 'src/content/beautiful-brain.md; hub-education.md',
    publication: 'published',
  },
  {
    id: 'neuroaesthetics-lec',
    legacyId: 'neuroaesthetics-lec',
    slug: 'neuroaesthetics',
    programmeType: 'lecture',
    title: {
      ru: 'Нейроэстетика',
      en: 'Neuroaesthetics',
    },
    summary: {
      ru: 'Лекция для художников, кураторов и междисциплинарной аудитории о восприятии искусства.',
      en: 'A lecture for artists, curators and interdisciplinary audiences on the perception of art.',
    },
    story: {
      ru: 'Программа связывает теории зрительного восприятия с современным медиаискусством. Обсуждаем внимание, значимость и ожидания, эстетические решения и отклик аудитории. Отдельная тема — этические границы художественного воздействия.',
      en: 'The programme connects theories of visual perception with contemporary media art. We discuss attention, salience and expectations, aesthetic choices and audience response. A separate topic explores the ethical boundaries of artistic influence.',
    },
    topics: [
      {
        ru: 'Зрительное восприятие и современное искусство',
        en: 'Visual perception and contemporary art',
      },
      {
        ru: 'Внимание, значимость и ожидания',
        en: 'Attention, salience and expectations',
      },
      {
        ru: 'Этика эстетического воздействия',
        en: 'Ethics of aesthetic influence',
      },
    ],
    audience: {
      ru: 'Художники, кураторы и междисциплинарная аудитория',
      en: 'Artists, curators and interdisciplinary audiences',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'documented',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: [],
    cases: [],
    works: [],
    source: 'src/content/neuroaesthetics-lec.md; hub-education.md',
    publication: 'published',
  },
  {
    id: 'sound-brain',
    legacyId: 'sound-brain',
    slug: 'sound-and-attention',
    programmeType: 'lecture',
    title: {
      ru: 'Звук и синхронизация',
      en: 'Sound and Synchronization',
    },
    summary: {
      ru: 'Лекция с практикой направленного слушания о звуке, внимании и опыте восприятия.',
      en: 'A lecture with guided listening on sound, attention and perceptual experience.',
    },
    story: {
      ru: 'Ритм, плотность звука и резонанс рассматриваются через слуховое внимание и проектирование звуковой среды. Участники пробуют направленное слушание и короткую рефлексию до и после. Демонстрационный нейровизуальный слой включается по задаче программы; сходство ощущений не объявляется доказанной физиологической синхронизацией.',
      en: 'Rhythm, sound density and resonance are explored through auditory attention and sound-environment design. Participants try guided listening and a short reflection before and after. A neurovisual demonstration is included when relevant; shared sensations are not presented as proof of physiological synchronization.',
    },
    topics: [
      {
        ru: 'Слуховая обработка и внимание',
        en: 'Auditory processing and attention',
      },
      {
        ru: 'Пассивное и направленное слушание',
        en: 'Passive and guided listening',
      },
      {
        ru: 'Рефлексия и проектирование звуковой среды',
        en: 'Reflection and sound-environment design',
      },
    ],
    audience: {
      ru: 'Аудитория и адаптация определяются по задаче программы',
      en: 'The audience and any adaptations are agreed for each programme.',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'documented',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: [],
    cases: [],
    works: [],
    source: 'src/content/sound-brain.md; hub-education.md',
    publication: 'published',
  },
  {
    id: 'taste-brain',
    legacyId: 'taste-brain',
    slug: 'taste-and-the-brain',
    programmeType: 'lecture',
    title: {
      ru: 'Вкус и мозг',
      en: 'Taste and the Brain',
    },
    summary: {
      ru: 'Интерактивная лекция о вкусе, запахе, текстуре и роли контекста в восприятии еды.',
      en: 'An interactive lecture on taste, smell, texture and the role of context in food perception.',
    },
    story: {
      ru: 'Программа разбирает различие между вкусом и целостным восприятием еды, роль памяти, внимания и ожиданий. Короткие сенсорные задания и изменение контекста помогают сравнивать впечатления участников. Прикладная часть посвящена проектированию гастрономического опыта и событий. Состав заданий и подготовку площадки согласуем отдельно.',
      en: 'The programme distinguishes taste from the overall flavour experience and explores the role of memory, attention and expectations. Short sensory tasks and changes in context help participants compare impressions. The applied section looks at designing gastronomic experiences and events. We agree the tasks and venue preparation separately.',
    },
    topics: [
      {
        ru: 'Вкус и мультисенсорное восприятие',
        en: 'Taste and multisensory perception',
      },
      {
        ru: 'Свет, звук, нарратив и ожидания',
        en: 'Light, sound, narrative and expectations',
      },
      {
        ru: 'Сенсорные задания и групповая рефлексия',
        en: 'Sensory tasks and group reflection',
      },
    ],
    audience: {
      ru: 'Аудитория и адаптация определяются по задаче программы',
      en: 'The audience and any adaptations are agreed for each programme.',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'documented',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: [],
    cases: [],
    works: [],
    source: 'src/content/taste-brain.md; hub-education.md',
    publication: 'published',
  },
  {
    id: 'feedback-empathy-brain',
    legacyId: 'feedback-empathy-brain',
    slug: 'empathy-protocol',
    programmeType: 'lecture',
    title: {
      ru: 'Техноэмпатия',
      en: 'Technoempathy',
    },
    summary: {
      ru: 'Научно-популярная лекция о биологической обратной связи и о том, как технологии могут помогать людям лучше чувствовать и понимать друг друга.',
      en: 'A popular science lecture on biofeedback and how technology might help people better sense and understand one another.',
    },
    story: {
      ru: 'Что меняется в отношениях между людьми, когда часть их физиологических процессов становится видимой? Биологическая обратная связь (БОС) возвращает человеку информацию о его собственном теле: например, электрическую активность мозга (ЭЭГ) можно преобразовать в изменяющийся образ или звук. В коллективной БОС несколько участников одновременно наблюдают отклики друг друга и соотносят их со своими ощущениями, вниманием и поведением. На примерах «Нейромандалы», «Нейросинхронизации» и спектакля «Интерференция реальностей» мы обсуждаем, как художественная среда может вызывать сопереживание, усиливать взаимное внимание и создавать условия для эмпатии. Общий образ помогает сопоставлять наблюдения, замечать различия и искать общий язык. При этом физиологические сигналы не измеряют эмпатию напрямую и не раскрывают содержание мыслей.',
      en: 'What changes between people when some of their physiological processes become visible? Biofeedback returns information about the body to the person: for example, electrical brain activity (EEG) can be transformed into changing images or sounds. In collective biofeedback, several participants observe one another’s responses in real time and relate them to their own sensations, attention and behaviour. Drawing on Neuromandala, Neurosynchronization and the performance Interference of Realities, we discuss how an artistic environment might evoke empathic responses, strengthen mutual attention and create conditions for empathy. Shared imagery helps people compare observations, notice differences and find a common language. Physiological signals do not directly measure empathy or reveal the content of thoughts.',
    },
    topics: [
      {
        ru: 'Биологическая обратная связь: от измерения сигнала к художественному образу',
        en: 'Biofeedback: from measured signals to artistic imagery',
      },
      {
        ru: 'Коллективная биологическая обратная связь: наблюдение, сонастройка и совместное внимание',
        en: 'Collective biofeedback: observation, attunement and shared attention',
      },
      {
        ru: 'Техноэмпатия: условия для сопереживания, примеры и границы интерпретации',
        en: 'Technoempathy: conditions for empathy, examples and limits of interpretation',
      },
    ],
    audience: {
      ru: 'Аудитория и адаптация определяются по задаче программы',
      en: 'The audience and any adaptations are agreed for each programme.',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'documented',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: ['event-bauman-lecture'],
    cases: [],
    works: ['neuromandala', 'neurosync', 'interference'],
    source: 'src/content/feedback-empathy-brain.md; hub-education.md',
    publication: 'published',
  },
  {
    id: 'gong',
    legacyId: 'gong',
    slug: 'gong-theatre',
    programmeType: 'workshop',
    title: {
      ru: 'Гонг Театр',
      en: 'Gong Theatre',
    },
    summary: {
      ru: 'Звуковая практика с ведущим, живыми инструментами и нейровизуальной средой.',
      en: 'A guided sound practice with live instruments and a neurovisual environment.',
    },
    story: {
      ru: 'Живой гонг, обертоновые инструменты или резонансные звуковые фактуры направляют внимание слушателя. Нейровизуальная среда дополняет опыт присутствия и совместного слушания; после практики участники обсуждают свои впечатления. Состав исполнителей, оборудование и длительность определяем при подготовке.',
      en: 'A live gong, overtone instruments or resonant sound textures guide the listener’s attention. A neurovisual environment complements the experience of presence and shared listening; participants discuss their impressions afterwards. Performers, equipment and duration are agreed during preparation.',
    },
    topics: [
      {
        ru: 'Живой акустический слой',
        en: 'Live acoustic layer',
      },
      {
        ru: 'Фасилитируемое внимание',
        en: 'Facilitated attention',
      },
      {
        ru: 'Визуальная интерпретация и рефлексия',
        en: 'Visual interpretation and reflection',
      },
    ],
    audience: {
      ru: 'Аудитория и адаптация определяются по задаче программы',
      en: 'The audience and any adaptations are agreed for each programme.',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'documented',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: [],
    cases: [],
    works: [],
    source: 'src/content/gong.md; hub-education.md',
    publication: 'published',
  },
  {
    id: 'neuromandala-workshop',
    legacyId: 'hub-education',
    slug: 'neuromandala-workshop',
    programmeType: 'workshop',
    title: {
      ru: 'Практикум Нейромандалы',
      en: 'Neuromandala Workshop',
    },
    summary: {
      ru: 'Знакомство с нейроинтерфейсом, наблюдение визуализации и работа с собственным опытом.',
      en: 'An introduction to neural interfaces, observation of the visualization and exploration of personal experience.',
    },
    story: {
      ru: 'Участники знакомятся с ЭЭГ-нейроинтерфейсами и наблюдают, как сигналы становятся генеративным изображением. Практика соединяется с обсуждением и созданием собственного материала. Базовый сценарий: 1,5–3 часа для группы 10–30 человек с 14 лет. Участники работают с датчиками по очереди; программа для детей 8–14 лет требует отдельной подготовки.',
      en: 'Participants explore EEG neurointerfaces and observe how signals become generative images. Practical work is combined with discussion and creating their own material. The baseline scenario is 1.5–3 hours for 10–30 people aged 14 and over. Participants take turns using sensors; a programme for children aged 8–14 requires separate preparation.',
    },
    topics: [
      {
        ru: 'Знакомство с интерфейсом и наблюдение',
        en: 'Introduction to the interface and observation',
      },
      {
        ru: 'Практика участия и обсуждение',
        en: 'Participation practice and discussion',
      },
      {
        ru: 'Создание собственного материала',
        en: 'Creating personal material',
      },
    ],
    audience: {
      ru: 'Архивный сценарий: с 14 лет; детская адаптация согласуется отдельно',
      en: 'Archival scenario: age 14+; a children’s adaptation is scoped separately',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'documented',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: [],
    cases: [],
    works: [],
    source: 'src/content/hub-education.md',
    publication: 'published',
  },
  {
    id: 'neuro-laboratory',
    legacyId: 'hub-education',
    slug: 'neuro-laboratory',
    programmeType: 'laboratory',
    title: {
      ru: 'Нейролаборатория',
      en: 'Neuro Laboratory',
    },
    summary: {
      ru: 'Многодневная образовательная программа с лекциями, практикой и созданием работ участников.',
      en: 'A multi-day educational programme combining lectures, practice and participant-created works.',
    },
    story: {
      ru: 'Летняя школа или интенсив на 2–5 дней объединяет лекции, практикумы и создание собственных работ с Нейромандалой. Возраст аудитории, число встреч, оборудование, содержание и результат работы участников определяем под задачи программы.',
      en: 'A summer school or two-to-five-day intensive brings together lectures, workshops and creating original works with Neuromandala. Audience age, number of sessions, equipment, content and participants’ outcomes are tailored to the programme’s aims.',
    },
    topics: [
      {
        ru: 'Искусство и восприятие',
        en: 'Art and perception',
      },
      {
        ru: 'Практика работы с обратной связью',
        en: 'Biofeedback practice',
      },
      {
        ru: 'Создание работы и обсуждение результатов',
        en: 'Creating a work and discussing outcomes',
      },
    ],
    audience: {
      ru: 'Аудитория и адаптация определяются по задаче программы',
      en: 'The audience and any adaptations are agreed for each programme.',
    },
    authorsNote: {
      ru: 'Авторская программа ODA.dream. Состав ведущих согласуется для конкретного приглашения.',
      en: 'An ODA.dream programme. Facilitators are agreed for the invitation.',
    },
    deliveryStatus: 'proposed',
    conditions: [
      {
        id: 'programme-brief',
        label: {
          ru: 'Длительность и условия',
          en: 'Duration and conditions',
        },
        value: {
          ru: 'Длительность, ведущих, оборудование, доступность и условия записи согласуем при подготовке встречи.',
          en: 'We agree duration, facilitators, equipment, accessibility and recording arrangements when preparing the meeting.',
        },
        state: 'per-brief',
      },
    ],
    media: [],
    cases: [],
    works: [],
    source: 'src/content/hub-education.md',
    publication: 'published',
  },
];
export const programmes: Programme[] = definitions.map((row) => ({
  ...participationDetails['talk-workshop'],
  ...row,
  programmeType: row.programmeType as Programme['programmeType'],
  deliveryStatus: row.deliveryStatus as Programme['deliveryStatus'],
  publication: row.publication as Publication,
  conditions: row.conditions as ParticipationDetail['conditions'],
  reviewNotes: [],
  scope: educationOverview.scope,
  participation:
    row.programmeType === 'lecture'
      ? {
          ru: 'Разговор, наблюдение и обсуждение; демонстрация и добровольное участие уточняются под тему.',
          en: 'Conversation, observation and discussion; demonstration and voluntary participation are scoped for the topic.',
        }
      : row.id === 'gong'
        ? {
            ru: 'Фасилитируемое слушание живого звука и рефлексия опыта.',
            en: 'Facilitated listening to live sound and reflection on the experience.',
          }
        : row.programmeType === 'laboratory'
          ? {
              ru: 'Лекции, воркшопы и сессии создания собственной работы с обсуждением.',
              en: 'Lectures, workshops and sessions for creating and discussing personal work.',
            }
          : {
              ru: 'Наблюдение визуализации, практика участия и обсуждение собственного материала.',
              en: 'Observing the visualization, participation practice and discussion of personal material.',
            },
  outcome:
    row.programmeType === 'laboratory'
      ? {
          ru: 'Согласованный результат собственной работы участников; содержание и способ представления определяются в брифе.',
          en: 'An agreed outcome of participants’ work; content and presentation are scoped in the brief.',
        }
      : {
          ru: 'Знакомство с темой и материал для обсуждения/рефлексии собственного опыта.',
          en: 'An introduction to the topic and material for discussing or reflecting on personal experience.',
        },
  sourceRefs: [
    sourceSnapshots[(row.legacyId === 'hub-education' ? 'hub-education' : row.legacyId) + '.md'],
    sourceSnapshots['hub-education.md'],
  ],
}));
