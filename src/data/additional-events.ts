import type { CaseEvent, Localized, Organization, Media } from './site';
import { sourceSnapshots } from './editorial';
import { schoolEvents, educationEventRefs } from './additional-programmes';

import psycoachPublicGallery from './psycoach-gallery';

const l = (ru: string, en: string): Localized => ({ ru, en });
const psycoachDraftFiles = import.meta.env?.DEV
  ? import.meta.glob<string>('../assets/events/psycoach-expo-2026/*.{webp,mp4}', {
      eager: true,
      import: 'default',
      query: '?url',
    })
  : {};
interface PsycoachGallery {
  cover: string;
  main: string[];
  end: string[];
  records: {
    key: string;
    kind: string;
    caption: Localized;
    width: number;
    height: number;
    rights: string;
    source: string;
    credit?: Localized;
  }[];
}
const psycoachLocalGalleries = import.meta.env?.DEV
  ? import.meta.glob<PsycoachGallery>('./psycoach-gallery.local.json', { eager: true, import: 'default' })
  : {};
const psycoachPrivateSrc = (file: string) =>
  psycoachDraftFiles[`../assets/events/psycoach-expo-2026/${file}`];
const psycoachGallery = psycoachLocalGalleries['./psycoach-gallery.local.json'] ?? psycoachPublicGallery;
const psycoachMediaId = (key: string) => `psycoach-expo-2026-${key}`;
const psycoachLetterId = psycoachMediaId('letter');
const psycoachRecords = psycoachGallery.records.filter(
  (record) => record.rights === 'cleared' || !!psycoachPrivateSrc(`${record.key}.webp`),
);
const psycoachAvailableIds = new Set(psycoachRecords.map(({ key }) => psycoachMediaId(key)));
type Definition = Pick<CaseEvent, 'id' | 'title' | 'summary' | 'date' | 'place' | 'role'> &
  Partial<CaseEvent> & { files: string[] };
const definitions: Definition[] = [
  {
    id: 'zaryadye-truth-2026',
    date: '2026',
    detailPage: true,
    work: 'neuromandala',
    title: l('Нейромандала. Внутренняя честность · «Правда»', 'Neuromandala: Inner Honesty · Truth'),
    summary: l(
      'Показ из линии «Нейромандала: MindGrid» в мультимедийной части выставки «Традиционные ценности. Правда».',
      'A presentation from the Neuromandala: MindGrid series in the multimedia section of Traditional Values: Truth.',
    ),
    place: l('Москва · Подземный музей парка «Зарядье»', 'Moscow · Zaryadye Park Underground Museum'),
    role: l(
      'Авторы работы — Ольга и Далер Арабовы (ODA.dream). Кураторы мультимедийной части — Стелла Лабужская и Ирина Арнаут.',
      'The artists are Olga and Daler Arabov (ODA.dream). The multimedia section was curated by Stella Labuzhskaya and Irina Arnaut.',
    ),
    story: [
      {
        id: 'inner-honesty',
        title: l('Как появилась работа', 'How the work came together'),
        body: l(
          '«Внутренняя честность» продолжает линию «Нейромандала: MindGrid» после двух показов в рамках «Терраформинга»: в МФТИ и на FestTech в музее «АТОМ». Для работы в Зарядье мы вернулись к записям перформанса. В монтаже мы сопоставили избранные реплики участников с показаниями, которые в эти моменты выводились на экран.',
          'Inner Honesty continues the Neuromandala: MindGrid series after two presentations of Terraforming: at MIPT and at the ATOM Museum during FestTech. For the work at Zaryadye, we returned to the performance recordings. We made a compilation that brings together selected remarks and comments from participants and the readings displayed on screen at the time.',
        ),
      },
      {
        id: 'radical-honesty',
        title: l('Почему «Внутренняя честность»', 'Why “Inner Honesty”?'),
        body: l(
          'С 2019 года мы наблюдаем, как люди, создавая персональную Нейромандалу с помощью биологической обратной связи, замечают в себе что-то новое. Сначала мы использовали этот процесс в коучинге, а затем перенесли его в искусство. На перформансе создание Нейромандалы происходит публично: то, что человек не всегда успевает осмыслить или назвать, становится частью работы.\n\nМы называем это радикальной честностью, иногда — нейронудизмом. Для нас это не проверка на правду, а момент, когда человек открывает часть своего внутреннего мира. Когда несколько людей делают это на глазах друг у друга, нам кажется, что между ними возникает связь: в разговоре всплывает то, что для них по-настоящему важно.',
          'Since 2019, we have watched people discover something about themselves while making a personal Neuromandala through biofeedback. We first explored this process in coaching, then brought it into our art practice. In performance, making a Neuromandala happens in public: what a person may not yet have had time to understand or put into words becomes part of the work.\n\nWe call this radical honesty, or sometimes neuro-nudism. For us, it is not a test of truth but a moment in which someone reveals part of their inner world. When several people do this in front of one another, we sense a connection between them: what really matters to them comes to the surface in conversation.',
        ),
      },
      {
        id: 'credits',
        title: l('Авторы и кураторы', 'Artists and curators'),
        body: l(
          'Авторы работы — Ольга и Далер Арабовы (ODA.dream). Кураторы мультимедийной части выставки — Стелла Лабужская и Ирина Арнаут.',
          'The artists are Olga and Daler Arabov (ODA.dream). The multimedia section was curated by Stella Labuzhskaya and Irina Arnaut.',
        ),
      },
    ],
    eventLinks: [
      {
        href: 'https://msk.kassir.ru/vystavki/vyistavka-traditsionnyie-tsennosti-pravda',
        title: l('Афиша выставки', 'Exhibition listing'),
      },
    ],
    files: ['studio-credits-2026-12-06.md', 'inner-honesty-editorial-2026-12-06.md'],
  },
  {
    id: 'festtech-2026',
    date: '2026-09-05',
    detailPage: true,
    work: 'neuromandala',
    title: l('Нейромандала · «Терраформинг» / FestTech', 'Neuromandala · Terraforming / FestTech'),
    summary: l(
      'Отдельный показ «Нейромандалы» в арт-секции «Научные миры» фестиваля FestTech после выставки «Терраформинг» в МФТИ.',
      'A separate presentation of Neuromandala in the Scientific Worlds art section of FestTech, after the Terraforming exhibition at MIPT.',
    ),
    place: l('Москва · Музей «АТОМ», ВДНХ', 'Moscow · ATOM Museum, VDNH'),
    role: l(
      'Авторы «Нейромандалы» — Ольга и Далер Арабовы. Кураторы арт-секции — Екатерина Чаркина и Екатерина Фоминых-Капица.',
      'Neuromandala by Olga and Daler Arabov. The art section was curated by Ekaterina Charkina and Ekaterina Fominykh-Kapitsa.',
    ),
    eventLinks: [
      {
        href: 'https://www.nkj.ru/prtnews/60566/',
        title: l('Итоги FestTech и арт-секции', 'FestTech and art section report'),
      },
      {
        href: 'https://atommedia.online/press-releases/rosatom-vystupil-generalnym-partnerom-festivalya-festtech/',
        title: l('Дата и площадка фестиваля', 'Festival date and venue'),
      },
    ],
    files: ['studio-credits-2026-12-06.md'],
  },
  {
    id: 'psycoach-expo-2026',
    legacyId: undefined,
    date: '2026-11-20',
    publication: 'published',
    type: 'performance',
    detailPage: true,
    work: 'mindshow',
    title: l('«Нейромандала» на PSYCOACH EXPO', 'Neuromandala at PSYCOACH EXPO'),
    summary: l(
      '20 ноября 2026 года Ольга и Далер Арабовы (ODA.dream) представили научно-художественный перформанс «Нейромандала» в вечерней программе PSYCOACH EXPO, выставки психологии и коучинга, в московском EVENT-ХОЛЛЕ «ИнфоПространство». Показ продолжил серию «Нейромандала: MindShow». На сцене сигналы ЭЭГ добровольцев из зала в реальном времени превращались в изображение и звук.',
      'On 20 November 2026, Olga and Daler Arabov (ODA.dream) presented Neuromandala, a performance combining art and science, in the evening programme of PSYCOACH EXPO, a psychology and coaching exhibition at Moscow’s InfoSpace Event Hall. The performance continued the Neuromandala: MindShow series. Onstage, EEG signals from audience volunteers were transformed into images and sound in real time.',
    ),
    place: l('Москва, EVENT-ХОЛЛ «ИнфоПространство»', 'Moscow, InfoSpace Event Hall'),
    placeUrl: 'https://psycoach-expo.ru/place',
    participationRole: l('Авторы и исполнители', 'Artists and performers'),
    role: l(
      'Ольга и Далер Арабовы представили аудиовизуальный перформанс в программе выставки.',
      'Olga and Daler Arabov presented an audiovisual performance as part of the exhibition programme.',
    ),
    story: [
      {
        id: 'signal-onstage',
        title: l('Как возникает «Нейромандала»', 'How a Neuromandala takes shape'),
        body: l(
          'Участники надевали датчик ЭЭГ и наблюдали, как меняется композиция, которую система строила по их сигналу. Изображение и звук давали им обратную связь и становились частью происходящего на сцене.',
          'Participants wore an EEG sensor and watched the system build a changing composition from their signal. The images and sound gave them feedback and became part of what unfolded onstage.',
        ),
      },
      {
        id: 'attention',
        title: l('Кто наблюдает', 'Who is watching'),
        body: l(
          'В центре работы — движение внимания между телом, ощущениями, пространством и другими людьми. Человек смотрит на возникающий образ, а зал наблюдает и за человеком, и за образом. Как меняется личное переживание в присутствии других? Перформанс оставляет зрителю пространство для собственной интерпретации.',
          'The work follows attention as it moves between the body, sensations, the surrounding space and other people. The participant watches the emerging image while the audience watches both the person and the image. How does a private experience change in the presence of others? The performance leaves room for each viewer’s interpretation.',
        ),
      },
      {
        id: 'studio-preparation',
        title: l('Студийная запись', 'Studio recording'),
        body: l(
          '14 октября, до выставки, в студии записали короткую версию «Нейромандалы», интервью и приглашение на показ. В студийных кадрах видны пробы изображения на экранах, расположение камер и рабочее место команды.',
          'On 14 October, ahead of the exhibition, a short version of Neuromandala was recorded in the studio along with an interview and an invitation to the performance. The studio footage shows screen tests, camera positions and the team’s workstation.',
        ),
      },
      {
        id: 'after-the-show',
        title: l('После показа', 'After the performance'),
        body: l(
          '25 ноября журнал «Фокус внимания» опубликовал репортаж о выставке. Лариса Потёмкина посвятила «Нейромандале» отдельный раздел и описала, как отличались образы, возникавшие у разных участников.',
          'On 25 November, Fokus Vnimaniya published a report on the exhibition. Larisa Potyomkina devoted a section to Neuromandala and described how the images differed from one participant to another.',
        ),
      },
    ],
    contextParagraphs: [
      l(
        'PSYCOACH EXPO проходила с 19 по 21 ноября 2026 года. Площадка выставки находится по адресу: Москва, 1-й Зачатьевский переулок, 4.',
        'PSYCOACH EXPO ran from 19 to 21 November 2026. The venue is at 4 First Zachatievsky Lane, Moscow.',
      ),
    ],
    eventLinks: [
      {
        href: 'https://psycoach-expo.ru/program',
        title: l('Программа PSYCOACH EXPO', 'PSYCOACH EXPO programme'),
      },
      {
        href: 'https://fokus-vnimaniya.com/v-moskve-proshla-vystavka-psihologii-i-kouchinga-psycoach-expo/',
        title: l('Репортаж журнала «Фокус внимания»', 'Coverage by Fokus Vnimaniya'),
      },
    ],
    coverMedia: psycoachMediaId(psycoachGallery.cover),
    presentationMedia: psycoachGallery.main.map(psycoachMediaId).filter((id) => psycoachAvailableIds.has(id)),
    storyMedia: [
      ...psycoachGallery.end.map(psycoachMediaId).filter((id) => psycoachAvailableIds.has(id)),
      psycoachLetterId,
    ],
    media: [...psycoachAvailableIds, psycoachLetterId],
    files: ['event-psycoach-expo-2026.md'],
  },
  {
    id: 'isadora-2026',
    legacyId: undefined,
    date: '2026-11-07',
    type: 'laboratory',
    detailPage: true,
    publication: 'published',
    participationStatus: 'held',
    title: l(
      'Лаборатория «Внутри/снаружи» на XXII Международном фестивале современной хореографии «Айседора»',
      'Inside/Outside Laboratory at the 22nd Isadora International Festival of Contemporary Choreography',
    ),
    summary: l(
      'Лаборатория о внимании в танце и перформансе: как меняется движение, когда внимание направлено на тело, пространство, партнёра или зрителя.',
      'A laboratory on attention in dance and performance, exploring how movement changes when attention turns to the body, the space, a partner or the audience.',
    ),
    place: l('Москва, Малые своды ГЭС-2', 'Moscow, Small Vaults at GES-2'),
    placeUrl: 'https://ges-2.org/small-vaults',
    participationRole: l('Приглашённые эксперты', 'Invited experts'),
    role: l(
      'Мы провели лабораторию о внимании в исполнительских искусствах.',
      'We led a laboratory on attention in the performing arts.',
    ),
    story: [
      {
        id: 'attention',
        title: l('Куда направлено внимание', 'Where attention goes'),
        hideHeading: true,
        body: l(
          'Мы предложили рассмотреть внимание как материал исполнительских искусств. Задача лаборатории — проследить, как меняется сценическая ситуация, когда исполнитель обращается к собственным ощущениям или переносит внимание на пространство, партнёра и зрителя.',
          'We approached attention as a material for the performing arts. The laboratory asked how a performance situation changes when performers attend to their own sensations or shift their attention to the space, a partner or the audience.',
        ),
      },
      {
        id: 'feedback',
        title: l('Обратная связь', 'Feedback'),
        hideHeading: true,
        body: l(
          'Один из вопросов лаборатории — как обратная связь влияет на происходящее. Мы рассматривали её как часть взаимодействия: то, что исполнитель и зритель узнают о происходящем, может менять их дальнейшие действия и восприятие.',
          'One question concerned how feedback shapes what happens. We considered it part of the interaction: what performers and audiences learn about the situation can influence what they do and perceive next.',
        ),
      },
    ],
    eventLinks: [
      {
        href: 'https://ivsu.ivanovo.ac.ru/about_the_university/news/18358/',
        title: l('Отчёт ИвГУ о фестивале', 'Ivanovo State University festival report'),
      },
      {
        href: 'https://isadoradance.ru/',
        title: l('Сайт Центра современной хореографии', 'Centre for Contemporary Choreography website'),
      },
      { href: 'https://ges-2.org/small-vaults', title: l('Малые своды ГЭС-2', 'Small Vaults at GES-2') },
      {
        href: 'https://isadoradance.ru/festival-aysedora/master-klassy/',
        title: l(
          'Янг Лиу в программе мастер-классов 2025 года',
          'Yang Liu in the 2025 masterclass programme',
        ),
      },
      {
        href: 'https://ns1.ivanovo.ac.ru/about_the_university/faculty/1108/1227/news/18356/',
        title: l('Состав жюри фестиваля 2026 года', '2026 festival jury'),
      },
      {
        href: 'https://www.isadoradance.ru/komanda/',
        title: l('История фестиваля на сайте организатора', 'Festival history on the organiser’s website'),
      },
      {
        href: 'https://ktyz.ru/news/xvi-mezhdunarodnyy-festival-sovremennoy-khoreografii-aysedora.htm',
        title: l(
          'Программа и цели фестиваля · Красноярский ТЮЗ',
          'Festival programme and aims · Krasnoyarsk Youth Theatre',
        ),
      },
    ],
    participants: [
      {
        name: l('Абхилаш Нингаппа', 'Abhilash Ningappa'),
        role: l(
          'Гость лаборатории, индийский хореограф. В Бангалоре основал резиденцию',
          'Laboratory guest and Indian choreographer. In Bangalore he founded',
        ),
        affiliation: {
          title: l('Play Practice Artists Residency', 'Play Practice Artists Residency'),
          href: 'https://www.playpractice.in/residency-1',
        },
        quote: l(
          'Мне было очень интересно, особенно то, какие вопросы вы поднимаете о внимании, восприятии, сознании и отношениях между исполнителями и зрителями.',
          'I found the experience very interesting, particularly the questions you are exploring around attention, perception, consciousness and the relationship between performers and audiences.',
        ),
      },
      {
        name: l('Янг Лиу', 'Yang Liu'),
        role: l(
          'Гость лаборатории и член жюри «Айседоры» 2026 года. Китайский танцовщик, хореограф и педагог, доцент',
          'Laboratory guest and member of the 2026 Isadora jury. Chinese dancer, choreographer and educator, and associate professor at',
        ),
        affiliation: {
          title: l('Пекинской танцевальной академии', 'Beijing Dance Academy'),
          href: 'https://www.bda.edu.cn/',
        },
      },
    ],
    contextParagraphs: [
      l(
        '«Айседора» — международный фестиваль современной хореографии, который Центр современной хореографии проводит с 2001 года. Фестиваль начинался в Красноярске. В его программу входят спектакли, конкурс хореографов, мастер-классы и лаборатории. Фестиваль знакомит зрителей с разными направлениями современного танца и создаёт пространство для работы и обмена опытом между танцовщиками и хореографами из разных стран.',
        'Isadora is an international festival of contemporary choreography organised by the Centre for Contemporary Choreography since 2001. It began in Krasnoyarsk. Its programme includes performances, a choreography competition, masterclasses and laboratories. The festival introduces audiences to different approaches to contemporary dance and gives dancers and choreographers from different countries a place to work and exchange ideas.',
      ),
      l(
        'XXII фестиваль проходил в Москве с 4 по 7 ноября 2026 года. В конкурсной программе участвовали танцовщики из Москвы, Минска и других городов, от Санкт-Петербурга до Владивостока, а среди членов жюри были хореографы из Индии, Китая и Беларуси. ODA.dream провели лабораторию в Малых сводах ГЭС-2 как приглашённые эксперты.',
        'The 22nd festival took place in Moscow from 4 to 7 November 2026. The competition brought together dancers from Moscow, Minsk and other cities, from Saint Petersburg to Vladivostok, and the jury included choreographers from India, China and Belarus. ODA.dream led the laboratory at the Small Vaults of GES-2 as invited experts.',
      ),
    ],
    coverMedia: 'isadora-2026-f211',
    presentationMedia: [
      'isadora-2026-f182',
      'isadora-2026-f246',
      'isadora-2026-f190',
      'isadora-2026-v01',
      'isadora-2026-f133',
      'isadora-2026-f031',
      'isadora-2026-f167',
      'isadora-2026-f159',
      'isadora-2026-f020',
      'isadora-2026-f067',
      'isadora-2026-f033',
      'isadora-2026-v14',
    ],
    storyMedia: [
      'isadora-2026-f232',
      'isadora-2026-f221',
      'isadora-2026-f222',
      'isadora-2026-f238',
      'isadora-2026-v12',
      'isadora-2026-f248',
      'isadora-2026-f208',
      'isadora-2026-f192',
      'isadora-2026-f180',
      'isadora-2026-f126',
      'isadora-2026-f100',
      'isadora-2026-f242',
      'isadora-2026-v13',
    ],
    media: [
      'isadora-2026-f211',
      'isadora-2026-f182',
      'isadora-2026-f246',
      'isadora-2026-f190',
      'isadora-2026-v01',
      'isadora-2026-f133',
      'isadora-2026-f031',
      'isadora-2026-f167',
      'isadora-2026-f159',
      'isadora-2026-f020',
      'isadora-2026-f067',
      'isadora-2026-f033',
      'isadora-2026-v14',
      'isadora-2026-f232',
      'isadora-2026-f221',
      'isadora-2026-f222',
      'isadora-2026-f238',
      'isadora-2026-v12',
      'isadora-2026-f248',
      'isadora-2026-f208',
      'isadora-2026-f192',
      'isadora-2026-f180',
      'isadora-2026-f126',
      'isadora-2026-f100',
      'isadora-2026-f242',
      'isadora-2026-v13',
    ],
    files: ['event-isadora-2026.md'],
  },
  {
    id: 'rukami-2020',
    date: '2020-12-05',
    dateEnd: '2020-12-06',
    dateMeaning: 'event-window',
    title: { ru: 'NeuroSync · Rukami', en: 'NeuroSync · Rukami' },
    summary: {
      ru: 'Проект NeuroSync отмечен благодарностью организаторов онлайн-фестиваля идей и технологий.',
      en: 'Project NeuroSync received an acknowledgement from the online festival of ideas and technology.',
    },
    place: { ru: 'Онлайн · Великий Новгород', en: 'Online · Veliky Novgorod' },
    role: {
      ru: 'Участие проекта NeuroSync в онлайн-фестивале идей и технологий.',
      en: 'Participation by project NeuroSync in the online festival of ideas and technology.',
    },
    files: ['OwnerRecognition/ODA - 2020 Руками - NeuroSync.pdf'],
    detailPage: true,
    limitations: [],
  },
  {
    id: 'national-business-awards-2025',
    date: '2025',
    title: {
      ru: 'Технологии и инновации · Национальная бизнес-премия',
      en: 'Technology and Innovation · National Business Awards',
    },
    summary: {
      ru: 'Благодарность творческому дуэту ODA.dream за помощь в организации мероприятия.',
      en: 'An acknowledgement to ODA.dream for helping organise the event.',
    },
    place: { ru: 'Площадка в документе не указана', en: 'Venue not stated in the document' },
    role: {
      ru: 'Помощь в организации мероприятия.',
      en: 'Organisational support for the event.',
    },
    files: ['OwnerRecognition/ODA - 2025 ТПП.pdf'],
    detailPage: true,
  },
  {
    id: 'oktava-2021',
    date: '2021-04-12',
    type: 'lecture',
    work: 'neurosync',
    title: l('Лекция и нейросинхронизация · «Октава»', 'Lecture and neurosynchronization · Oktava'),
    summary: l(
      'Лекция и демонстрация синхронизации родителя и ребёнка.',
      'A lecture and a parent–child synchronization demonstration.',
    ),
    place: l('Тула · творческий кластер «Октава»', 'Tula · Oktava creative cluster'),
    role: l('Лекция и демонстрация «Нейросинхронизации».', 'Lecture and Neurosynchronization demonstration.'),
    files: ['Obsidian_Oktava_2021.md'],
  },
  {
    id: 'frequencies-2025',
    featuredOnHome: true,
    date: '2025-10-16',
    dateEnd: '2025-11-30',
    dateMeaning: 'event-window',
    work: 'neuromandala',
    title: l('Нейромандала · Частоты 6.0', 'Neuromandala · Frequencies 6.0'),
    summary: l(
      'Живой перформанс и коллективный нейропортрет выставки «Комиссия по трёхтысячному году».',
      'A live performance and collective neuro-portrait at the Commission for the Year Three Thousand exhibition.',
    ),
    place: l('Москва · Галерея на Песчаной', 'Moscow · Gallery on Peschanaya'),
    role: l(
      'Художественная система, запись и участие посетителей. Куратор выставки — Елена Ковылина; видеоотчёт — Сергей Страхов.',
      'Artistic system, recording and visitor participation. Exhibition curated by Elena Kovylina; video report by Sergey Strakhov.',
    ),
    source: 'https://t.me/odadream/708',
    eventLinks: [
      { href: 'https://psch.vzmoscow.ru/chastoty6_0', title: l('Страница выставки', 'Exhibition page') },
    ],
    files: ['hub-chastoti.md', 'Golem_Frequencies_2025.md', 'Golem_Public_Event_Reports.json'],
    limitations: [],
  },
  {
    id: 'wind-of-change-2024',
    date: '2024-11-18',
    dateMeaning: 'reported-by',
    work: 'neurobattle',
    title: l('Парадокс Успеха · Ветер перемен', 'Paradox of Success · Wind of Change'),
    summary: l(
      'Нейроигра для участников семейного благотворительного события.',
      'A neuro-game for participants in a family charity event.',
    ),
    place: l('Площадка не уточнена', 'Venue unspecified'),
    role: l(
      'Нейроигры и разговор об эмпатии; дети и родители участвовали в парных игровых сессиях.',
      'Neuro-games and a conversation about empathy; children and parents joined paired game sessions.',
    ),
    source: 'https://t.me/odadream/475',
    files: ['Golem_Public_Event_Reports.json', 'neurobattle.md'],
    limitations: [
      l(
        'Дата в хронологии — 18 ноября 2024 года, день публикации отчёта. Игра тогда называлась «Нейробитва».',
        'The timeline date, 18 November 2024, is the report publication date. The game was then known as Neurobattle.',
      ),
    ],
  },
  {
    id: 'synergy-bali-2022',
    featuredOnHome: true,
    date: '2022-08-06',
    work: 'rings',
    relatedWorks: ['mom-baby'],
    title: l('ODA.dream · Synergy Crypto & NFT Forum', 'ODA.dream · Synergy Crypto & NFT Forum'),
    summary: l(
      'Форумный дебют ODA.dream на Бали: история колец, линия Материя и начало «Мамы и Малыша».',
      'ODA.dream’s forum debut in Bali: the ring story, the Materia line and the beginning of Mom & Baby.',
    ),
    place: l('Бали · Synergy Crypto & NFT Forum', 'Bali · Synergy Crypto & NFT Forum'),
    role: l(
      'Авторский показ истории колец и материальных объектов; диалог с Александрой Борзых стал исходным контекстом вложенного кулона.',
      'Presenting the ring story and material objects; the conversation with Alexandra Borzikh became the origin context for the nested pendant.',
    ),
    files: ['proof-oda-synergy-forum-2022.md', 'Golem_Synergy_Bali_2022.md', 'oda-rings.md', 'mom-baby.md'],
    limitations: [
      l(
        'В материалах представлен баннер первого форумного показа ODA.dream.',
        'The materials include a banner from ODA.dream’s first forum presentation.',
      ),
    ],
  },
  {
    id: 'meditation-day-2026',
    date: '2026-05-24',
    dateMeaning: 'reported-by',
    participationStatus: 'held',
    work: 'neuromandala',
    title: l(
      'Нейромандала · III Международный день медитации',
      'Neuromandala · third International Meditation Day',
    ),
    summary: l(
      'Живая визуализация Нейромандалы Натали Осман на главной сцене.',
      'Live visualization of Natali Osman’s Neuromandala on the main stage.',
    ),
    place: l('Площадка не уточнена', 'Venue unspecified'),
    role: l(
      'Запись и визуализация нейросигнала. Натали Осман — ведущая медитации и приглашающая сторона.',
      'Recording and visualizing the neural signal. Natali Osman led the meditation and invited the studio.',
    ),
    source: 'https://t.me/odadream/760',
    files: ['Golem_Public_Event_Reports.json', 'proof-tst-meditation-day.md'],
    limitations: [
      l(
        'Дата в хронологии — 24 мая 2026 года, день публикации отчёта студии.',
        'The timeline date, 24 May 2026, is the publication date of the studio’s report.',
      ),
    ],
  },
  {
    id: 'ashram-birthday-2024',
    date: '2024-06-25',
    work: 'mindshow',
    context: 'private',
    title: l('MindShow · день рождения Ashram', 'MindShow · Ashram birthday'),
    summary: l(
      'Нейровизуальная среда для дня рождения студии практик.',
      'A neurovisual environment for the practice studio’s birthday.',
    ),
    place: l('Москва · студия Ashram', 'Moscow · Ashram Studio'),
    role: l(
      'Подготовка и проведение MindShow для студии Ashram.',
      'Preparing and presenting MindShow for Ashram Studio.',
    ),
    organizations: ['ashram'],
    files: ['event-ashram-birthday-2024.md', 'Golem_Event_Ashram_2024.md'],
  },
  {
    id: 'ashram-tim',
    date: '2023',
    dateMeaning: 'series-start',
    work: 'theatre-my-name',
    context: 'private',
    title: l('Театр Имени Меня · практики в Ashram', 'Theatre of My Name · Ashram practices'),
    summary: l(
      'Повторяющиеся сессии «Театра Имени Меня» в пространстве практик с 2023 года.',
      'Recurring Theatre of My Name sessions in a practice space since 2023.',
    ),
    place: l('Москва · студия Ashram', 'Moscow · Ashram Studio'),
    role: l(
      'Художественный протокол, нейровизуальная система и фасилитация. Натали Осман — принимающая сторона.',
      'Artistic protocol, neurovisual system and facilitation. Natali Osman hosted the sessions.',
    ),
    organizations: ['ashram'],
    files: ['event-ashram-tim.md', 'org-ashram.md'],
    media: ['ashram-neuro-art-dance-poster'],
    limitations: [],
  },
  {
    id: 'audi-application-2020',
    legacyId: 'event-audi-brand-2024',
    date: '2020-07-12',
    participationStatus: 'submitted',
    context: 'application',
    work: 'mindshow',
    title: l(
      'Project Cocktail · заявка Audi Born Digital',
      'Project Cocktail · Audi Born Digital submission',
    ),
    summary: l(
      'Конкурсная концепция нейростенда MindGrid: запись нейрограмм, ассоциации участников и несколько экранов.',
      'A competition concept for the MindGrid stand: neurogram recording, participant associations and multiple screens.',
    ),
    place: l('Москва · концепция для Audi City Moscow', 'Moscow · concept for Audi City Moscow'),
    role: l(
      'Конкурсная заявка с интерактивной инсталляцией на тему «Пограничность».',
      'A competition submission for an interactive installation on the theme of liminality.',
    ),
    organizations: ['audi'],
    files: ['event-audi-brand-2024.md', 'Golem_Event_Audi_2020.md'],
    limitations: [],
  },
  {
    id: 'bauman-2025',
    date: '2025',
    method: 'neuromandala',
    participationStatus: 'invited',
    type: 'lecture',
    title: l('Лекция о брейнхакинге · МГТУ им. Баумана', 'Brain-hacking lecture · Bauman MSTU'),
    summary: l(
      'Архивное приглашение к лекции в контексте «Москва 2030».',
      'An archival lecture invitation in the Moscow 2030 context.',
    ),
    place: l('Москва · МГТУ им. Баумана', 'Moscow · Bauman MSTU'),
    role: l('Приглашение к лекции о брейнхакинге.', 'An invitation to give a lecture on brain hacking.'),
    organizations: ['bauman', 'moscow2030'],
    media: ['event-bauman-lecture'],
    files: ['event-bauman-moscow2030-2025.md'],
    limitations: [],
  },
  {
    id: 'byob-2019',
    featuredOnHome: true,
    date: '2019-12-22',
    work: 'mindshow',
    title: l('MindGrid · BYOB 2019', 'MindGrid · BYOB 2019'),
    summary: l(
      'Первый показ ранней линии MindShow на московском проекционном фестивале.',
      'The first presentation of the early MindShow trajectory at Moscow’s projection festival.',
    ),
    place: l('Москва · BYOB', 'Moscow · BYOB'),
    role: l(
      'Живая ЭЭГ-визуализация под историческим именем MindGrid. Екатерина Калашникова — организатор.',
      'Live EEG visualisation under the historical MindGrid name. Ekaterina Kalashnikova organised the event.',
    ),
    files: ['event-byob-2019.md', 'event-byob.md'],
    limitations: [
      l(
        '«Нейроанализ события» — художественная интерпретация динамики записи.',
        'Event neuroanalysis is an artistic interpretation of the recording’s dynamics.',
      ),
    ],
  },
  {
    id: 'byob-2020',
    date: '2020-08-15',
    method: 'neuromandala',
    title: l('MultiSync · BYOB 2020', 'MultiSync · BYOB 2020'),
    summary: l(
      'Коллективная визуализация нескольких ЭЭГ-потоков на базе Нейромандалы.',
      'A collective visualisation of multiple EEG streams using Neuromandala.',
    ),
    place: l('Москва · BYOB', 'Moscow · BYOB'),
    role: l(
      'Групповая запись и генеративная визуализация. Екатерина Калашникова — организатор.',
      'Group recording and generative visualisation. Ekaterina Kalashnikova organised the event.',
    ),
    files: ['event-byob-2020.md', 'event-byob.md', 'multisync.md'],
  },
  {
    id: 'gonchar-2024',
    date: '2024',
    work: 'mindshow',
    context: 'private',
    participationStatus: 'recorded',
    title: l('Частное нейрошоу · Ната Гончар', 'Private neuro-show · Nata Gonchar'),
    summary: l(
      'Архивный контекст частного приглашения к нейровизуальной и лекционной программе.',
      'An archival context for a private invitation to a neurovisual and lecture programme.',
    ),
    place: l('Москва', 'Moscow'),
    role: l(
      'Приглашённая программа; запись связывает её с MindShow.',
      'An invited programme, linked to MindShow in the record.',
    ),
    files: ['event-gonchar-private-2024.md'],
    limitations: [],
  },
  {
    id: 'gong-fest-2024',
    date: '2024-07-05',
    dateEnd: '2024-07-07',
    dateMeaning: 'event-window',
    work: 'neuromandala',
    relatedProgrammes: ['sound-brain'],
    title: l('Нейромандала · Гонг Фест 2024', 'Neuromandala · Gong Fest 2024'),
    summary: l(
      'Запись ЭЭГ во время гонг-медитации; здесь возникла лекция «Звук и мозг».',
      'EEG recording during gong meditation; the Sound and Brain lecture originated here.',
    ),
    place: l('Сергиев Посад', 'Sergiev Posad'),
    role: l(
      'Нейровизуальная запись в звуковой практике. Николай Льговский и Центр гонг-медитации — организаторы.',
      'Neurovisual recording within a sound practice. Nikolay Lgovsky and the Gong Meditation Centre organised the festival.',
    ),
    files: ['event-gong-fest-2024.md', 'Golem_Event_Gong_2024.md'],
    limitations: [
      l(
        'Даты в хронологии относятся к фестивалю в целом.',
        'The timeline dates cover the festival as a whole.',
      ),
    ],
  },
  {
    id: 'gong-fest-2025',
    date: '2025-07-04',
    dateEnd: '2025-07-06',
    dateMeaning: 'event-window',
    programme: 'sound-brain',
    type: 'lecture',
    title: l('«Звук и мозг» · Гонг Фест 2025', 'Sound and Brain · Gong Fest 2025'),
    summary: l(
      'Лекция и перформанс в этнопарке «Кочевник».',
      'A lecture and performance at the Kochevnik ethnopark.',
    ),
    place: l('Сергиев Посад · этнопарк «Кочевник»', 'Sergiev Posad · Kochevnik ethnopark'),
    role: l(
      'Лекция «Звук и мозг» и перформанс; организатор — Николай Льговский, оборудование предоставил шатёр AUM.',
      'Sound and Brain lecture and performance; Nikolay Lgovsky organised the festival and the AUM tent provided equipment.',
    ),
    files: ['event-gong-fest-2025.md', 'Golem_Event_Gong_2025.md'],
    limitations: [],
  },
  {
    id: 'hse-2025',
    date: '2025-03-25',
    programme: 'beautiful-brain',
    type: 'lecture',
    title: l('«Красиво про мозг» · НИУ ВШЭ', 'Beautiful About the Brain · HSE University'),
    summary: l(
      'Иммерсивная лекция для студентов 2–3 курса ИРКИ НИУ ВШЭ, профиль «Запуск и управление медиастартапом».',
      'An immersive lecture for second- and third-year students at HSE’s Creative Industries Institute, Media Startup Launch and Management programme.',
    ),
    place: l('Москва · НИУ ВШЭ', 'Moscow · HSE University'),
    role: l('Приглашённые авторы и ведущие лекции.', 'Invited lecture authors and facilitators.'),
    organizations: ['hse'],
    files: ['event-hse-beautiful-brain-2025.md', 'proof-let-hse-beautiful-brain.md'],
    sourceRefs: [
      sourceSnapshots['event-hse-beautiful-brain-2025.md'],
      sourceSnapshots['proof-let-hse-beautiful-brain.md'],
      ...educationEventRefs.hse,
    ],
    limitations: [],
  },
  {
    id: 'itb-lab-2024',
    legacyId: 'event-itb-lab-2024-11',
    date: '2024-11-08',
    work: 'theatre-my-name',
    relatedWorks: ['neurosync'],
    context: 'laboratory',
    type: 'laboratory',
    title: l('Нейроинтерфейсы в танце · лаборатория ИТБ', 'Neurointerfaces in dance · ITB laboratory'),
    summary: l(
      'Внутренняя сессия с «Театром Имени Меня» и «Нейросинхронизацией».',
      'An internal session with Theatre of My Name and Neurosynchronization.',
    ),
    place: l('Калуга · Инновационный культурный центр', 'Kaluga · Innovation Cultural Centre'),
    role: l(
      'Нейровизуальная система и протоколы участия; Ксения Голыжбина организовала лабораторию с театром балета.',
      'Neurovisual system and participation protocols; Ksenia Golyzhibina organised the laboratory with the ballet theatre.',
    ),
    organizations: ['ikc', 'itb'],
    files: ['event-itb-lab-2024-11.md', 'event-kod-provincii.md'],
    limitations: [
      l(
        'Закрытая рабочая сессия с труппой Инновационного театра балета.',
        'A closed working session with the Innovation Ballet Theatre company.',
      ),
    ],
  },
  {
    id: 'kod-provincii-2024',
    legacyId: 'event-kod-provincii',
    date: '2024',
    work: 'theatre-my-name',
    relatedWorks: ['neurosync'],
    relatedProgrammes: ['feedback-empathy-brain', 'dance-feedback'],
    title: l(
      'Код провинции · научная хореографическая конференция',
      'Code of Province · scientific choreography conference',
    ),
    summary: l(
      'Лекция «Мозг, БОС и техноэмпатия», «Театр Имени Меня» и «Нейросинхронизация».',
      'Brain, Feedback and Techno-Empathy lecture, Theatre of My Name and Neurosynchronization.',
    ),
    place: l('Калужская область', 'Kaluga region'),
    role: l(
      'Лекция и два перформанса. Организаторы — Ксения Голыжбина и Елена Панасенко.',
      'A lecture and two performances. Ksenia Golyzhibina and Elena Panasenko organised the conference.',
    ),
    files: ['event-kod-provincii.md', 'event-tsiolkovsky.md'],
    sourceRefs: [
      sourceSnapshots['event-kod-provincii.md'],
      sourceSnapshots['event-tsiolkovsky.md'],
      ...educationEventRefs.dance,
    ],
    limitations: [
      l(
        'Встреча с театром балета ИКЦ положила начало последующей постановочной линии.',
        'The meeting with the ballet theatre at the Innovation Cultural Centre began a continuing line of stage work.',
      ),
    ],
  },
  {
    id: 'korablik-2020',
    date: '2020-03-15',
    work: 'theatre-my-name',
    relatedWorks: ['neuromandala'],
    title: l('Кораблик · дебют «Театра Имени Меня»', 'Korablik · Theatre of My Name debut'),
    summary: l(
      'Телесно-двигательная сессия, из которой вырос протокол «Театра Имени Меня».',
      'A movement session from which the Theatre of My Name protocol emerged.',
    ),
    place: l('Подмосковье · ретрит «Кораблик»', 'Moscow region · Korablik retreat'),
    role: l(
      'ODA.dream привезла Нейромандалу для демонстрации. Юлия Коричина предложила участникам петь и танцевать мандалы; протокол «свидетель / движущиеся» формировался совместно.',
      'ODA.dream brought Neuromandala for a demonstration. Yulia Korichina invited participants to sing and dance the mandalas; the witness/mover protocol developed together.',
    ),
    files: ['event-korablik-2020.md', 'theatre-my-name.md'],
  },
  {
    id: 'lamborghini-tea',
    legacyId: 'event-lamborghini-brand-2024',
    date: '2025-12-14',
    dateMeaning: 'reported-by',
    work: 'mindshow',
    context: 'private',
    title: l('Lamborghini Edition · нейродегустация чая', 'Lamborghini Edition · neuro-assisted tea tasting'),
    summary: l(
      'Закрытое мероприятие клуба владельцев Lamborghini с нейровизуальной интерпретацией дегустации.',
      'A private Lamborghini owners’ club event with a neurovisual interpretation of tea tasting.',
    ),
    place: l('Место не установлено', 'Location unconfirmed'),
    role: l(
      'Версия Нейромандалы для перформанса, подготовленного вместе с «Мудро Чай».',
      'A Neuromandala version for a performance prepared with Mudro Chay.',
    ),
    organizations: ['mudro-chay'],
    files: ['event-lamborghini-brand-2024.md', 'Golem_Telegram_Lamborghini.json'],
    source: 'https://t.me/odadream/722',
    limitations: [
      l(
        '14 декабря 2025 года — дата сообщения о перформансе для клуба владельцев Lamborghini.',
        '14 December 2025 is the report date for the performance for the Lamborghini owners’ club.',
      ),
    ],
  },
  {
    id: 'merck-2025',
    legacyId: 'event-merck-corporate',
    date: '2025',
    programme: 'neuroaesthetics-lec',
    type: 'lecture',
    participationStatus: 'recorded',
    title: l('Science-art лекция · Merck', 'Science-art lecture · Merck'),
    summary: l('Лекция для корпоративной аудитории.', 'A lecture for a corporate audience.'),
    place: l('Москва · площадка не установлена', 'Moscow · venue unconfirmed'),
    role: l('Корпоративная лекционная программа.', 'A corporate lecture programme.'),
    organizations: ['merck'],
    files: ['event-merck-corporate.md', 'org-merck.md'],
    limitations: [],
  },
  {
    id: 'mipt-2025',
    legacyId: 'event-mipt-terraforming-2025',
    date: '2025-12-09',
    dateEnd: '2026-03-31',
    dateMeaning: 'event-window',
    work: 'neuromandala',
    relatedWorks: ['mindshow'],
    relatedProgrammes: ['neuromandala-workshop'],
    title: l('Нейромандала · Терраформинг / МФТИ', 'Neuromandala · Terraforming / MIPT'),
    summary: l(
      'Перформанс и инсталляция с персональными нейромандалами и коллективным архивом записи.',
      'A performance and installation with personal neuromandalas and a collective recording archive.',
    ),
    place: l('МФТИ · выставка «Терраформинг»', 'MIPT · Terraforming exhibition'),
    role: l(
      'Нейроинтерфейсы, генеративная визуализация и аудиовизуальный перформанс. Руководитель выставки — Екатерина Фоминых-Капица.',
      'Neurointerfaces, generative visuals and audiovisual performance. Exhibition lead: Ekaterina Fominykh-Kapitsa.',
    ),
    organizations: ['mipt'],
    media: ['neuromandala-terra'],
    files: [
      'event-mipt-terraforming-2025.md',
      'Golem_Event_Terraforming_2025.md',
      'proof-mipt-letter.md',
      'hub-education.md',
    ],
    limitations: [],
  },
  {
    id: 'bashkiria-2025',
    legacyId: 'event-pleinair-bashkiria-2025',
    date: '2025',
    work: 'neuromandala',
    title: l('Цифровой пленэр · Шульган-Таш', 'Digital plein-air · Shulgan-Tash'),
    summary: l(
      'Участие в первом цифровом пленэре в Башкортостане.',
      'Participation in the first digital plein-air in Bashkortostan.',
    ),
    place: l('Шульган-Таш · Башкортостан', 'Shulgan-Tash · Bashkortostan'),
    role: l(
      'Нейровизуальная практика в пленэрном контексте.',
      'Neurovisual practice within the plein-air context.',
    ),
    files: ['event-pleinair-bashkiria-2025.md', 'proof-let-bashkiria.md', 'proof-press-tskhr-bashkiria.md'],
    limitations: [],
  },
  {
    id: 'metro-2024',
    legacyId: 'event-pleinair-metro-2024',
    date: '2025-03-19',
    work: 'neuromandala',
    title: l('Цифровой пленэр · метро «Фонвизинская»', 'Digital plein-air · Fonvizinskaya metro'),
    summary: l(
      'Нейровизуальная работа в пространстве московского метро.',
      'Neurovisual work in the Moscow metro setting.',
    ),
    place: l('Москва · станция «Фонвизинская»', 'Moscow · Fonvizinskaya station'),
    role: l(
      'Участие в цифровом пленэре; архив связывает событие с сюжетом НТВ.',
      'Participation in a digital plein-air; the archive links the event to an NTV report.',
    ),
    eventLinks: [
      {
        href: 'https://vzmoscow.ru/tpost/2hi0jg6tl1-iskusstvo-v-metro',
        title: l('Хронология проекта «Искусство в метро»', 'Art in the Metro programme chronology'),
      },
    ],
    files: ['event-pleinair-metro-2024.md', 'proof-press-ntv-metro.md', 'studio-credits-2026-12-06.md'],
  },
  {
    id: 'portal-2024',
    featuredOnHome: true,
    date: '2024',
    work: 'mindshow',
    relatedWorks: ['neuromandala'],
    title: l('MindShow · Портал 2030–2050 / Гиперкуб', 'MindShow · Portal 2030–2050 / Hypercube'),
    summary: l(
      'Вывод нейровизуальной системы на фасад Гиперкуба в Сколково.',
      'Presenting the neurovisual system on the Hypercube facade in Skolkovo.',
    ),
    place: l('Сколково · Гиперкуб', 'Skolkovo · Hypercube'),
    role: l(
      'Визуальная система MindShow / Нейромандала для крупной архитектурной проекции.',
      'A MindShow / Neuromandala visual system for a large architectural projection.',
    ),
    organizations: ['moscow2030'],
    files: ['event-portal-2024.md', 'event-portal.md'],
    limitations: [],
  },
  {
    id: 'sber-2025',
    featuredOnHome: true,
    legacyId: 'event-sber-lecture-2025',
    date: '2025',
    programme: 'neuroaesthetics-lec',
    type: 'lecture',
    participationStatus: 'held',
    title: l('Science-art лекция · Сбербанк', 'Science-art lecture · Sberbank'),
    summary: l(
      'Лекция для корпоративной аудитории; на архивном кадре обозначена тема «БОС: разгадать сигналы мозга».',
      'A lecture for a corporate audience; the archival image names the topic Feedback: Decoding Brain Signals.',
    ),
    place: l('Москва', 'Moscow'),
    role: l('Приглашённая лекционная программа.', 'An invited lecture programme.'),
    organizations: ['sberbank'],
    media: ['event-sber-lecture'],
    files: ['event-sber-lecture-2025.md'],
    relatedProgrammes: ['beautiful-brain'],
    sourceRefs: [sourceSnapshots['event-sber-lecture-2025.md'], ...educationEventRefs.sber],
    limitations: [
      l(
        'Тема программы — «БОС: разгадать сигналы мозга». В программе также участвовал Рустам Боровик.',
        'The programme topic was Biofeedback: Understanding Brain Signals. Rustam Borovik also appeared in the programme.',
      ),
    ],
  },
  {
    id: 'tavrida-ai-2025',
    date: '2025-08-02',
    dateMeaning: 'event-window',
    participationStatus: 'submitted',
    context: 'application',
    work: 'cultural-neuro-code',
    title: l('Культурный код России · фестиваль ИИ', 'Cultural Code of Russia · AI festival'),
    summary: l(
      'Организаторы фестиваля ИИ поблагодарили Ольгу и Далера Арабовых за участие в проекте и работу над конкурсной заявкой.',
      'The AI festival organisers thanked Olga and Daler Arabov for contributing to the project and preparing their submission.',
    ),
    place: l('Судак · Таврида.АРТ', 'Sudak · Tavrida.ART'),
    role: l('Подготовка и подача конкурсной заявки.', 'Preparing and submitting a competition application.'),
    organizations: ['tavrida'],
    files: ['event-tavrida-ai-2025.md', 'Golem_Event_Tavrida_AI_2025.md'],
    limitations: [
      l(
        'Заявка связана с программой фестиваля 2 августа 2025 года.',
        'The application concerns the festival programme on 2 August 2025.',
      ),
    ],
  },
  {
    id: 'tavrida-gastro-2025',
    featuredOnHome: true,
    date: '2025-07-13',
    dateEnd: '2025-07-19',
    dateMeaning: 'event-window',
    participationStatus: 'held',
    type: 'lecture',
    programme: 'taste-brain',
    relatedWorks: ['neurobattle', 'neuromandala'],
    title: l('Мозг и вкус · «Гастро.Юг», Таврида.Арт', 'Brain and Taste · Gastro.Yug, Tavrida.Art'),
    summary: l(
      'Интерактивная лекция «Мозг и вкус: искусство осознанного восприятия» и практические занятия для участников арт-школы.',
      'The interactive lecture Brain and Taste: The Art of Mindful Perception and practical sessions for the art school participants.',
    ),
    place: l('Судак · Таврида.Арт', 'Sudak · Tavrida.Art'),
    role: l(
      'Ольга и Далер Арабовы: авторы и ведущие лекции и мастер-классов. В программу вошли наблюдение нейросигналов и нейросостязание участников.',
      'Olga and Daler Arabov authored and led the lecture and workshops. The programme included observing neural signals and a neurocompetition for participants.',
    ),
    organizations: ['tavrida'],
    participants: [
      { name: l('Ольга Арабова', 'Olga Arabov'), role: l('Автор и ведущая', 'Author and facilitator') },
      { name: l('Далер Арабов', 'Daler Arabov'), role: l('Автор и ведущий', 'Author and facilitator') },
    ],
    media: ['archive-talk-workshop-lectures-tavrida'],
    files: ['Obsidian_Tavrida_Gastro_2025.md'],
    source: 'Obsidian_Tavrida_Gastro_2025.md; owner confirmation 2026-10-13',
  },
  {
    id: 'tpp-2025',
    featuredOnHome: true,
    legacyId: 'event-tpp-mindshow-2025',
    date: '2025',
    work: 'mindshow',
    participationStatus: 'held',
    title: l('MindShow · Russian Digital Creative', 'MindShow · Russian Digital Creative'),
    summary: l(
      'Приглашённая нейровизуальная программа в контексте саммита.',
      'An invited neurovisual programme in the summit context.',
    ),
    place: l(
      'Москва · ТПП РФ по архивной записи',
      'Moscow · Russian Chamber of Commerce according to the archive',
    ),
    role: l('Экспертное приглашение с MindShow.', 'An expert invitation with MindShow.'),
    organizations: ['cci'],
    media: ['event-tpp-mindshow'],
    files: ['event-tpp-mindshow-2025.md'],
  },
  {
    id: 'techweek-2024',
    legacyId: 'event-techweek',
    date: '2024-11',
    method: 'neuromandala',
    type: 'lecture',
    title: l('Лекция · TechWeek', 'Lecture · TechWeek'),
    summary: l(
      'Лекционное участие Ольги и Далера Арабовых в московской конференции.',
      'Olga and Daler Arabov’s lecture contribution to the Moscow conference.',
    ),
    place: l('Москва', 'Moscow'),
    role: l(
      'Приглашённые спикеры; организатор — Корпорация Синергия.',
      'Invited speakers; Synergy Corporation organised the conference.',
    ),
    organizations: ['synergy'],
    files: ['event-techweek.md', 'Golem_Event_TechWeek_2024.md'],
    limitations: [],
  },
  {
    id: 'battle-billion-2024',
    legacyId: 'event-bitva-milliard-2024',
    date: '2024-11-26',
    work: 'neuromandala',
    relatedWorks: ['mindshow'],
    title: l('Нейропортрет · Битва за миллиард', 'Neuroportrait · Battle for a Billion'),
    summary: l(
      'Нейровизуальная инсталляция и коллективный образ форума по развитию городов и территорий.',
      'A neurovisual installation and collective image of the cities and territories development forum.',
    ),
    place: l('Россия · город не установлен', 'Russia · city unconfirmed'),
    role: l(
      'Нейростенд и персональные анимации. Организаторы — Егор Евланников и Сергей Львов.',
      'A neuro stand and personal animations. Organisers: Egor Evlannikov and Sergey Lvov.',
    ),
    files: ['event-bitva-milliard-2024.md', 'Golem_Event_Battle_Billion_2024.md'],
    limitations: [
      l(
        '«Нейропортрет форума» обозначает художественное произведение, а не доказанное измерение коллективного видения будущего.',
        'The forum neuroportrait denotes an artwork, not an established measurement of a collective vision of the future.',
      ),
    ],
  },
  {
    id: 'unique-russia-2026',
    legacyId: 'unique-russia',
    date: '2026-01-23',
    dateEnd: '2026-02-08',
    dateMeaning: 'event-window',
    method: 'neuromandala',
    type: 'discussion',
    title: l('Уникальная Россия · дискуссия о цифровом искусстве', 'Unique Russia · digital art discussion'),
    summary: l(
      'Панель о цифровом искусстве, искусственном интеллекте, авторском праве и художественных кейсах.',
      'A panel on digital art, artificial intelligence, copyright and artistic cases.',
    ),
    place: l('Москва · Гостиный двор', 'Moscow · Gostiny Dvor'),
    role: l(
      'Участие в дискуссии блока «Креативные индустрии» выставки-форума.',
      'Participation in the exhibition forum’s Creative Industries discussion.',
    ),
    files: ['unique-russia.md', 'Golem_Event_Unique_Russia_2026.md'],
    limitations: [
      l(
        'Указан период выставки-форума: 23 января — 8 февраля 2026 года.',
        'The dates cover the exhibition-forum: 23 January–8 February 2026.',
      ),
    ],
  },
  {
    id: 'ossetia-2025',
    featuredOnHome: true,
    legacyId: undefined,
    date: '2025-10-27',
    dateEnd: '2025-10-29',
    dateMeaning: 'event-window',
    work: 'cultural-neuro-code',
    title: l('Культурный код Северной Осетии', 'Cultural Code of North Ossetia'),
    summary: l(
      'Мультимедийная выставка в рамках социального проекта «Великая Россия».',
      'A multimedia exhibition within the Great Russia social project.',
    ),
    place: l('Москва', 'Moscow'),
    role: l(
      'Вклад в организацию и проведение выставки; МАМЭ и Центр межкультурной коммуникации — организаторы.',
      'A contribution to organising and presenting the exhibition; the Media Experts Association and the Intercultural Communication Centre were the organisers.',
    ),
    organizations: ['mame', 'communication-centre'],
    media: ['neuromandala-cultural-code'],
    files: ['Ossetia_2025_Golem_Source.md', 'cultural-neuro-code.md'],
    limitations: [],
  },
];

const baseAdditionalEvents: CaseEvent[] = definitions.map(({ files, ...row }) => ({
  legacyId:
    files[0].startsWith('event-') || files[0] === 'unique-russia.md'
      ? files[0].replace(/\.md$/, '')
      : undefined,
  slug: row.id,
  datePrecision: row.date.length === 4 ? 'year' : row.date.length === 7 ? 'month' : 'day',
  dateMeaning: 'participation',
  participationStatus: 'held',
  context: 'public',
  detailPage: false,
  featuredOnHome: false,
  type: 'presentation',
  organizations: [],
  organizationRoles: (row.organizations ?? []).map((organizationId) => ({
    organizationId,
    role: ['ikc', 'mipt', 'bauman'].includes(organizationId)
      ? 'venue'
      : organizationId === 'itb' || organizationId === 'mudro-chay'
        ? 'co-producer'
        : 'organizer',
    description: ['ikc', 'mipt', 'bauman'].includes(organizationId)
      ? l('Площадка события.', 'Event venue.')
      : organizationId === 'itb' || organizationId === 'mudro-chay'
        ? l('Соорганизация события.', 'Co-production of the event.')
        : l('Организация события.', 'Event organization.'),
  })),
  evidence: [],
  media: [],
  participants: [],
  story: [],
  limitations: [],
  relatedWorks: [],
  relatedProgrammes: [],
  source: `src/content/${files[0]}`,
  sourceRefs: files.map((file) => sourceSnapshots[file]),
  publication: 'published',
  ...row,
}));

export const additionalEvents: CaseEvent[] = [...baseAdditionalEvents, ...schoolEvents];

export interface EventSeries {
  id: string;
  legacyId: string;
  title: Localized;
  summary: Localized;
  cases: string[];
  sourceRefs: (typeof additionalEvents)[number]['sourceRefs'];
}
export const eventSeries: EventSeries[] = [
  {
    id: 'byob',
    legacyId: 'event-byob',
    title: l('BYOB', 'BYOB'),
    summary: l(
      'Проекционная фестивальная линия: от MindGrid к коллективной записи MultiSync и обновлённой MindShow.',
      'A projection-festival trajectory from MindGrid to collective MultiSync recording and the updated MindShow.',
    ),
    cases: ['byob-2019', 'byob-2020', 'byob-2026'],
    sourceRefs: [sourceSnapshots['event-byob.md']],
  },
  {
    id: 'portal',
    legacyId: 'event-portal',
    title: l('Портал 2030–2050', 'Portal 2030–2050'),
    summary: l(
      'Архитектурная проекция на Гиперкубе в 2024 году и участие в конкурсе медиаарта в 2025 году.',
      'An architectural projection on the Hypercube in 2024 and participation in a media-art contest in 2025.',
    ),
    cases: ['portal-2024', 'portal-2025'],
    sourceRefs: [sourceSnapshots['event-portal.md']],
  },
  {
    id: 'tsiolkovsky',
    legacyId: 'event-tsiolkovsky',
    title: l('Фестиваль Циолковского', 'Tsiolkovsky Festival'),
    summary: l(
      'От конференции и рабочей лаборатории к «Проекту Шрёдингер» и премьере «Интерференции реальностей».',
      'From a conference and working laboratory to Project Schrödinger and the Interference of Realities premiere.',
    ),
    cases: ['tsiolkovsky-2025', 'tsiolkovsky-2026'],
    sourceRefs: [sourceSnapshots['event-tsiolkovsky.md'], sourceSnapshots['event-kod-provincii.md']],
  },
  {
    id: 'gong-fest',
    legacyId: 'event-gong-fest',
    title: l('Гонг Фест', 'Gong Fest'),
    summary: l(
      'Нейровизуальная запись в звуковой практике и лекция «Звук и мозг».',
      'Neurovisual recording within sound practice and the Sound and Brain lecture.',
    ),
    cases: ['gong-fest-2024', 'gong-fest-2025'],
    sourceRefs: [
      sourceSnapshots['event-gong-fest.md'],
      sourceSnapshots['Golem_Event_Gong_2024.md'],
      sourceSnapshots['Golem_Event_Gong_2025.md'],
    ],
  },
];

export const eventOrganizations: Organization[] = [
  ['audi', 'Audi', 'Audi'],
  ['bauman', 'МГТУ им. Баумана', 'Bauman MSTU'],
  ['merck', 'Merck · архивное имя', 'Merck · archival name'],
  ['mipt', 'МФТИ', 'MIPT'],
  ['sberbank', 'Сбербанк', 'Sberbank'],
  ['tavrida', 'Таврида.АРТ', 'Tavrida.ART'],
  ['cci', 'ТПП РФ', 'Russian Chamber of Commerce'],
  ['synergy', 'Корпорация Синергия', 'Synergy Corporation'],
  ['mudro-chay', 'Мудро Чай', 'Mudro Chay'],
  ['mame', 'Международная ассоциация медиа-экспертов', 'International Media Experts Association'],
  [
    'communication-centre',
    'Центр межличностной и межкультурной коммуникации',
    'Interpersonal and Intercultural Communication Centre',
  ],
].map(([id, ru, en]) => ({
  id,
  legacyId: ['synergy', 'mudro-chay', 'mame', 'communication-centre'].includes(id) ? undefined : `org-${id}`,
  name: l(ru, en),
  role: id === 'mipt' || id === 'bauman' ? 'venue' : id === 'mudro-chay' ? 'co-producer' : 'organizer',
  source:
    definitions.find((row) => row.organizations?.includes(id))?.files[0] ?? 'Related event source record',
}));

const psycoachMedia: Media[] = psycoachRecords.map(
  ({ key, kind, caption, width, height, rights, source, credit }) => {
    const video = kind === 'video';
    const cleared = rights === 'cleared';
    const poster = cleared
      ? `/images/events/psycoach-expo-2026/${key}.webp`
      : psycoachPrivateSrc(`${key}.webp`);
    return {
      id: psycoachMediaId(key),
      kind: video ? 'video' : 'image',
      representation: video ? undefined : 'photograph',
      src: video ? psycoachPrivateSrc(`${key}.mp4`) : poster,
      poster: video ? poster : undefined,
      width,
      height,
      alt: caption,
      caption,
      credit,
      rights: cleared ? 'cleared' : 'review',
      originalAccess: 'internal',
      source,
    };
  },
);

export const eventMedia: Media[] = [
  ...psycoachMedia,
  {
    id: psycoachLetterId,
    kind: 'image',
    representation: 'document',
    src: '/images/recognition/psycoach-expo-2026.webp',
    width: 1960,
    height: 2636,
    alt: l(
      'Благодарность ODA.dream за участие в PSYCOACH EXPO 2026',
      'Letter of appreciation for ODA.dream’s participation in PSYCOACH EXPO 2026',
    ),
    caption: l('Благодарность за участие', 'Letter of appreciation'),
    credit: l('PSYCOACH EXPO', 'PSYCOACH EXPO'),
    rights: 'cleared',
    originalAccess: 'internal',
    source: 'event-psycoach-expo-2026.md',
  },
  {
    id: 'isadora-2026-f033',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f033.webp',
    width: 1280,
    height: 1920,
    alt: l('Янг Лиу на лаборатории «Внутри/снаружи»', 'Yang Liu at the Inside/Outside laboratory'),
    caption: l('F033 · Янг Лиу', 'F033 · Yang Liu'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2741.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2741.jpg',
      sha256: 'a2c3d4c79e98a80ec8a37956a56fd9c93511b2cc25766e948814d6f75028abad',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2741.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-v01',
    kind: 'video',
    src: '/videos/events/isadora-2026/v01.mp4',
    poster: '/videos/events/isadora-2026/v01.webp',
    width: 960,
    height: 540,
    alt: l('Фрагмент видео V01 из лаборатории', 'Video excerpt V01 from the laboratory'),
    caption: l('V01', 'V01'),
    rights: 'cleared',
    originalAccess: 'internal',
    source:
      'Dell event archive: originals/olga-org/19732334381770.mp4 [00:00:49.530–00:01:20.110]; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-v14',
    kind: 'video',
    src: '/videos/events/isadora-2026/v14.mp4',
    poster: '/videos/events/isadora-2026/v14.webp',
    width: 540,
    height: 960,
    alt: l('Фрагмент видео V14 из лаборатории', 'Video excerpt V14 from the laboratory'),
    caption: l('V14', 'V14'),
    rights: 'cleared',
    originalAccess: 'internal',
    source:
      'Dell event archive: originals/serafima-phone/IMG_5808.MOV [00:00:00.000–00:00:53.440]; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-v12',
    kind: 'video',
    src: '/videos/events/isadora-2026/v12.mp4',
    poster: '/videos/events/isadora-2026/v12.webp',
    width: 540,
    height: 960,
    alt: l('Фрагмент видео V12 из лаборатории', 'Video excerpt V12 from the laboratory'),
    caption: l('V12', 'V12'),
    rights: 'cleared',
    originalAccess: 'internal',
    source:
      'Dell event archive: originals/serafima-phone/IMG_5802.MOV [00:00:03.260–00:00:22.630]; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-v13',
    kind: 'video',
    src: '/videos/events/isadora-2026/v13.mp4',
    poster: '/videos/events/isadora-2026/v13.webp',
    width: 540,
    height: 960,
    alt: l('Фрагмент видео V13 из лаборатории', 'Video excerpt V13 from the laboratory'),
    caption: l('V13', 'V13'),
    rights: 'cleared',
    originalAccess: 'internal',
    source:
      'Dell event archive: originals/serafima-phone/IMG_5807.MOV [00:00:00.000–00:00:27.010]; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f211',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f211.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F211 из лаборатории «Внутри/снаружи»', 'Photo F211 from the Inside/Outside laboratory'),
    caption: l('F211', 'F211'),
    credit: l('Фото: Юлия Дударева', 'Photo: Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2961.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2961.jpg',
      sha256: '7ecd469b1952e22be8b61f80635dd996e1eec6c0564b89ba5c2552f36536e2be',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2961.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f182',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f182.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F182 из лаборатории «Внутри/снаружи»', 'Photo F182 from the Inside/Outside laboratory'),
    caption: l('F182', 'F182'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2930.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2930.jpg',
      sha256: '49e2fccad818dc866685bfae0f28eebbb5ecb8b26d085010b2e6656de10e055e',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2930.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f246',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f246.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F246 из лаборатории «Внутри/снаружи»', 'Photo F246 from the Inside/Outside laboratory'),
    caption: l('F246', 'F246'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_3008.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_3008.jpg',
      sha256: 'a1a347f03651b1b7dd29cc4616341f9e91e6e9f23b49f2839338cf2c4015dde4',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_3008.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f190',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f190.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F190 из лаборатории «Внутри/снаружи»', 'Photo F190 from the Inside/Outside laboratory'),
    caption: l('F190', 'F190'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2939.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2939.jpg',
      sha256: '76ad0b197bcb5275ab027af74ca2abfead9189e60817223416b827dba5f48118',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2939.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f133',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f133.webp',
    width: 1280,
    height: 1920,
    alt: l('Фото F133 из лаборатории «Внутри/снаружи»', 'Photo F133 from the Inside/Outside laboratory'),
    caption: l('F133', 'F133'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2859.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2859.jpg',
      sha256: '34067d136e8b46799916a4717e4d960c946e6301b1b284f7984b3880f593cf68',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2859.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f031',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f031.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F031 из лаборатории «Внутри/снаружи»', 'Photo F031 from the Inside/Outside laboratory'),
    caption: l('F031', 'F031'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2738.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2738.jpg',
      sha256: 'c02df14cebd4e7fdd33ea92b5d23f9b18dfa1027b3289a0f4e86077385ec1f91',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2738.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f167',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f167.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F167 из лаборатории «Внутри/снаружи»', 'Photo F167 from the Inside/Outside laboratory'),
    caption: l('F167', 'F167'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2909.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2909.jpg',
      sha256: '689afa4e30b6fb1f392af37f70dea489045c1a1330f7abe5eaed95a983ff739b',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2909.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f159',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f159.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F159 из лаборатории «Внутри/снаружи»', 'Photo F159 from the Inside/Outside laboratory'),
    caption: l('F159', 'F159'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2894.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2894.jpg',
      sha256: 'a9f29bdcb3fa4c702c87ee366fd53be0d915f1a7b3a103dc6a53f62ff6f25236',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2894.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f020',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f020.webp',
    width: 960,
    height: 1280,
    alt: l('Фото F020 из лаборатории «Внутри/снаружи»', 'Photo F020 from the Inside/Outside laboratory'),
    caption: l('F020', 'F020'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/serafima-phone/photo_28_2026-11-30_13-38-00.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/serafima-phone/photo_28_2026-11-30_13-38-00.jpg',
      sha256: 'b735523d2d571633780cae47d6e53ce4a13a13f58163f146690763b2edb6c7b9',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/serafima-phone/photo_28_2026-11-30_13-38-00.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f067',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f067.webp',
    width: 1920,
    height: 1280,
    alt: l(
      'Абхилаш Нингаппа на лаборатории «Внутри/снаружи»',
      'Abhilash Ningappa at the Inside/Outside laboratory',
    ),
    caption: l('F067 · Абхилаш Нингаппа', 'F067 · Abhilash Ningappa'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2787.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2787.jpg',
      sha256: '0b646248149130cb60b5c80f1052429f89c110e7571ebd271ba89fa04565af82',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2787.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f232',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f232.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F232 из лаборатории «Внутри/снаружи»', 'Photo F232 from the Inside/Outside laboratory'),
    caption: l('F232', 'F232'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2987.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2987.jpg',
      sha256: 'd09fc3c8037b509b69f5f57df7def9fad9ab9c1f6e1e19f5016014fb7cc46ec6',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2987.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f221',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f221.webp',
    width: 1280,
    height: 1920,
    alt: l('Фото F221 из лаборатории «Внутри/снаружи»', 'Photo F221 from the Inside/Outside laboratory'),
    caption: l('F221', 'F221'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2974.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2974.jpg',
      sha256: '3ef002c6f2ab4415c8e165d9e86e2446974f071deecd0ed6f8e196a34389cb49',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2974.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f222',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f222.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F222 из лаборатории «Внутри/снаружи»', 'Photo F222 from the Inside/Outside laboratory'),
    caption: l('F222', 'F222'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2975.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2975.jpg',
      sha256: '8665f41c7721ef34a432603417f2a17de85275341f719e5bf17402c96b1899bd',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2975.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f238',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f238.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F238 из лаборатории «Внутри/снаружи»', 'Photo F238 from the Inside/Outside laboratory'),
    caption: l('F238', 'F238'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2993.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2993.jpg',
      sha256: '62f40474bbe3d99b1a8836fec169c0f21d8cd47dc58eb1849d00dcf664419b7f',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2993.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f248',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f248.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F248 из лаборатории «Внутри/снаружи»', 'Photo F248 from the Inside/Outside laboratory'),
    caption: l('F248', 'F248'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_3010.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_3010.jpg',
      sha256: 'c58576fef7570383c737f236996f29be87d4a23ee086476168598968a035fa53',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_3010.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f208',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f208.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F208 из лаборатории «Внутри/снаружи»', 'Photo F208 from the Inside/Outside laboratory'),
    caption: l('F208', 'F208'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2958.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2958.jpg',
      sha256: '78238b7b08920cac190b41dc8dc77603b8f2e7d59009c9b33ccace93507ad475',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2958.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f192',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f192.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F192 из лаборатории «Внутри/снаружи»', 'Photo F192 from the Inside/Outside laboratory'),
    caption: l('F192', 'F192'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2941.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2941.jpg',
      sha256: '41f3752e77cc5b4c4cc4e631f8f92e7d21521cb970f6f9dd1cbef38b0fd77e76',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2941.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f180',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f180.webp',
    width: 1280,
    height: 1920,
    alt: l('Фото F180 из лаборатории «Внутри/снаружи»', 'Photo F180 from the Inside/Outside laboratory'),
    caption: l('F180', 'F180'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2928.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2928.jpg',
      sha256: 'c41ada9a7c4d1f69bee67df55b9fd46f10270f99c83f14afe2c9cb0659513691',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2928.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f126',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f126.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F126 из лаборатории «Внутри/снаружи»', 'Photo F126 from the Inside/Outside laboratory'),
    caption: l('F126', 'F126'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2852.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2852.jpg',
      sha256: '81faf4b1fa0e396a5925a82cf983811b78dde463333e6b6f74c7729608aabc04',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2852.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f100',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f100.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F100 из лаборатории «Внутри/снаружи»', 'Photo F100 from the Inside/Outside laboratory'),
    caption: l('F100', 'F100'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_2825.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_2825.jpg',
      sha256: 'ed02ecce45087d073d28e0248856aaf66c229c6284eec53263e41a99642af4e3',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_2825.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'isadora-2026-f242',
    kind: 'image',
    representation: 'photograph',
    src: '/images/events/isadora-2026/f242.webp',
    width: 1920,
    height: 1280,
    alt: l('Фото F242 из лаборатории «Внутри/снаружи»', 'Photo F242 from the Inside/Outside laboratory'),
    caption: l('F242', 'F242'),
    credit: l('Юлия Дударева', 'Yulia Dudareva'),
    rights: 'cleared',
    originalAccess: 'internal',
    archiveSource: {
      path: 'isadora-2026/yulia-dudareva/DSC_3004.jpg',
      inputPath: 'Z:/events/26-11-07_isadora_2026/originals/yulia-dudareva/DSC_3004.jpg',
      sha256: '944fcafc7f1758312c3d30535f47156fc69375930a62d1336b926268ee2ccf7d',
      sourceIds: ['isadora-2026'],
    },
    source:
      'Dell event archive: originals/yulia-dudareva/DSC_3004.jpg; owner confirmed publication rights 2026-11-30',
  },
  {
    id: 'ashram-neuro-art-dance-poster',
    kind: 'image',
    src: '/images/events/mindshow_ashram.webp',
    width: 608,
    height: 1080,
    alt: {
      ru: 'Архивная афиша Neuro Art Dance в контексте практик Ashram',
      en: 'An archival Neuro Art Dance poster in the Ashram practice context',
    },
    representation: 'poster',
    rights: 'cleared',
    caption: {
      ru: 'Neuro Art Dance · афиша встречи 19 января; год не указан.',
      en: 'Neuro Art Dance · poster for a 19 January meeting; year unspecified.',
    },
    source: 'Archive images/content/mindshow_ashram.webp; owner display permission 2026-10-07',
  },
  {
    id: 'event-bauman-lecture',
    kind: 'image',
    src: '/images/events/lectures-moscow2030.webp',
    width: 1920,
    height: 1080,
    alt: {
      ru: 'Архивный кадр лекционной программы «Москва 2030»',
      en: 'An archival image of the Moscow 2030 lecture programme',
    },
    representation: 'photograph',
    rights: 'cleared',
    caption: { ru: 'Лекционная программа «Москва 2030».', en: 'Moscow 2030 lecture programme.' },
    source: 'Archive images/content/lectures-moscow2030.webp; owner display permission 2026-10-07',
  },
  {
    id: 'event-sber-lecture',
    kind: 'image',
    src: '/images/events/lectures-sber.webp',
    width: 1920,
    height: 1080,
    alt: {
      ru: 'Архивный кадр лекционной программы для Сбербанка',
      en: 'An archival image of the Sberbank lecture programme',
    },
    representation: 'photograph',
    rights: 'cleared',
    caption: { ru: 'Лекционная программа для Сбербанка.', en: 'Lecture programme for Sberbank.' },
    source: 'Archive images/content/lectures-sber.webp; owner display permission 2026-10-07',
  },
  {
    id: 'event-tpp-mindshow',
    kind: 'image',
    src: '/images/events/mindshow_tpp.webp',
    width: 1920,
    height: 1080,
    alt: {
      ru: 'MindShow в контексте Russian Digital Creative',
      en: 'MindShow in the Russian Digital Creative context',
    },
    representation: 'photograph',
    rights: 'cleared',
    caption: { ru: 'MindShow · Russian Digital Creative.', en: 'MindShow · Russian Digital Creative.' },
    source: 'Archive images/content/mindshow_tpp.webp; owner display permission 2026-10-07',
  },
];
