import { Language, TranslationDictionary } from '../types/portfolio';

export const LANGUAGE_OPTIONS: ReadonlyArray<{
  code: Language;
  shortLabel: string;
  nativeName: string;
}> = [
  { code: 'kk', shortLabel: 'ҚАЗ', nativeName: 'Қазақша' },
  { code: 'ru', shortLabel: 'РУС', nativeName: 'Русский' },
  { code: 'en', shortLabel: 'ENG', nativeName: 'English' },
];

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      siteTitle: 'A World in Progress',
      siteDescription:
        'Personal and academic portfolio of Aiym, an Information Systems student at KBTU in Almaty, showcasing her education, interests, achievements, and future goals in Kazakh, Russian, and English.',
      htmlLang: 'en',
      skipToContent: 'Skip to main content',
      languageSwitcherLabel: 'Select language',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      primaryNavLabel: 'Primary navigation',
      footerNavLabel: 'Portfolio sections',
      backToTop: 'Back to top',
    },
    header: {
      brand: 'A World in Progress',
      menuHeading: 'Portfolio Index',
    },
    hero: {
      kicker: 'Personal Portfolio',
      title: 'A World in Progress',
      leadText:
        'Welcome to my little corner of the world. I am a third-year Information Systems student at KBTU, exploring technology, creativity and everything that helps me grow. This website brings together my academic journey, personal interests, projects and future aspirations.',
      secondaryCta: 'Contact Details',
      stripItems: [
        {
          index: '01.',
          label: 'Owner Name',
          value: 'Aiym',
        },
        {
          index: '02.',
          label: 'Focus',
          value: 'Information Systems Student',
        },
        {
          index: '03.',
          label: 'Location',
          value: 'Almaty, Kazakhstan',
        },
        {
          index: '04.',
          label: 'Languages',
          value: 'Қазақша · Русский · English',
        },
      ],
    },
    philosophy: {
      heading: 'A Space to Be Myself',
      body: 'This website is a reflection of my journey — the things I learn, the experiences I collect, the places that inspire me, and the person I am becoming.',
    },
    aboutSection: {
      kicker: '02. · About Me',
      heading: 'Beyond the Surface',
      subtitle: 'A little about my background, interests and perspective.',
      paragraphs: [
        'I am a third-year Information Systems student at the Kazakh-British Technical University (KBTU), currently exploring the intersection of technology, creativity and personal development.',
        'My interests go beyond my academic studies. I enjoy cooking and experimenting with new recipes, drawing, dancing, playing volleyball, and discovering films, dramas and anime. I am also interested in languages, different cultures and the beauty of nature — from quiet parks to mountains and the sea.',
        'I appreciate meaningful experiences, opportunities to learn and moments that allow me to see the world from a different perspective. I am still discovering my interests, developing my skills and shaping the direction I want to take in life.',
      ],
      portraitLabel: 'Personal Portrait',
      subsectionHeading: 'A Few Things That Define My World',
      pillars: [
        {
          number: '01.',
          heading: 'Education & Curiosity',
          body: 'My studies in Information Systems have introduced me to technology and programming. I enjoy learning new concepts and gradually expanding my knowledge.',
        },
        {
          number: '02.',
          heading: 'Creativity & Interests',
          body: 'Cooking, drawing, dancing, volleyball, films and exploring different cultures are some of the things that make my life more interesting.',
        },
        {
          number: '03.',
          heading: 'Perspective & Growth',
          body: 'I value kindness, personal development, new experiences and the opportunity to keep learning. I believe growth comes from being open to different perspectives.',
        },
      ],
      nextChapterCta: 'Continue to Education',
      backToIndexCta: 'All Chapters',
    },
    educationSection: {
      courses: {
        heading: 'Selected completed courses',
        items: [
          { title: 'Programming Principles I and II', description: 'Programming fundamentals studied across two consecutive courses.' },
          { title: 'Object-Oriented Programming and Design', description: 'Classes, objects and the design of structured programs.' },
          { title: 'Algorithms and Data Structures', description: 'Ways to organise data and solve problems efficiently.' },
          { title: 'Databases', description: 'Data modelling, relational databases and queries.' },
          { title: 'Web Development', description: 'Principles of building websites and web applications.' },
          { title: 'IT Infrastructure and Computer Networks', description: 'How IT systems and computer networks are organised.' },
          { title: 'Computer Systems Architecture', description: 'The structure and operation of computer systems.' },
          { title: 'Discrete Structures', description: 'Logic, sets and graphs as foundations of computing.' },
        ],
      },
      kicker: '03. · Education',
      heading: 'A growing journey of study and curiosity',
      description:
        'Two formative chapters that bridge dedicated foundational schooling with an unfolding path in Information Systems.',
      school: {
        number: 'Stage 01',
        stageLabel: 'School Education',
        statusText: 'Foundational Chapter',
        institution: 'Naimanbai School',
        subtitle: 'Secondary Education · Altyn Belgi Distinction (Алтын белгі)',
        highlights: [
          {
            label: 'Distinction',
            value: 'Graduated with the Altyn Belgi distinction (Алтын белгі)',
          },
          {
            label: 'Foundation',
            value: 'Built disciplined study habits and lasting curiosity across core subjects',
          },
        ],
        reflection:
          'A meaningful beginning that nurtured consistency, care for learning, and the confidence to step into technical studies.',
      },
      altynBelgiLabel: 'Altyn Belgi',
      altynBelgiDescription: 'Graduated with the Altyn Belgi distinction.',
      university: {
        number: 'Stage 02',
        stageLabel: 'University Education',
        statusText: 'In Progress · Third-Year Student',
        institution: 'Kazakhstan-British Technical University (KBTU)',
        subtitle: 'Major in Information Systems · Current Academic Chapter',
        highlights: [
          {
            label: 'Major',
            value: 'Information Systems',
          },
          {
            label: 'Current Status',
            value: 'Third-year undergraduate student',
          },
        ],
        reflection:
          'Exploring technology, systems thinking, and creative problem-solving—continuing to learn, build, and grow through each semester at KBTU.',
      },
      nextChapterCta: 'Continue to Beyond the Basics',
      backToIndexCta: 'All Chapters',
    },
    beyondTheBasics: {
      kicker: '04. · Beyond the Basics',
      heading: 'Beyond the Basics',
      description:
        'A collection of films, music and everyday interests that reflect my personal taste and the things I enjoy.',
      favouritesHeading: 'My Favourites',
      closeCardLabel: 'Close',
      musicPlayer: {
        previewBadge: '30s Preview',
        playTrackLabel: 'Play preview',
        pauseTrackLabel: 'Pause preview',
        loadingLabel: 'Loading preview…',
        playbackErrorLabel: 'Playback unavailable',
        previewUnavailableLabel: 'Audio preview unavailable',
        listenOnOfficialLabel: 'Listen on Apple Music',
        seekLabel: 'Seek playback position',
      },
      categories: {
        movies: {
          id: 'movies',
          number: '01.',
          title: 'Movies & Series',
          listHeading: 'My Favourites',
          items: [
            { number: '01', title: 'Harry Potter' },
            { number: '02', title: 'Stranger Things' },
            { number: '03', title: 'The Avengers' },
            { number: '04', title: 'The Green Mile' },
          ],
        },
        anime: {
          id: 'anime',
          number: '02.',
          title: 'Anime',
          listHeading: 'My Favourites',
          items: [
            { number: '01', title: 'Attack on Titan' },
            { number: '02', title: 'Naruto' },
            { number: '03', title: 'Demon Slayer' },
            { number: '04', title: 'A Silent Voice' },
          ],
        },
        music: {
          id: 'music',
          number: '03.',
          title: 'Music',
          listHeading: 'My Favourite Tracks',
          items: [
            { number: '01', title: 'Reflections', artist: 'The Neighbourhood' },
            { number: '02', title: 'Daddy Issues', artist: 'The Neighbourhood' },
            { number: '03', title: 'Pied Piper', artist: 'BTS' },
            { number: '04', title: 'ABUSE', artist: 'Ninety One' },
            { number: '05', title: 'Is There Someone Else?', artist: 'The Weeknd' },
          ],
        },
        hobbies: {
          id: 'hobbies',
          number: '04.',
          title: 'Hobbies & Interests',
          listHeading: 'Things I Enjoy',
          items: [
            {
              id: 'cooking',
              number: '01',
              title: 'Cooking and trying new recipes',
              description: 'Experimenting with ingredients and preparing warm homemade dishes.',
            },
            {
              id: 'drawing',
              number: '02',
              title: 'Drawing',
              description: 'Sketching ideas on paper and exploring quiet visual creativity.',
            },
            {
              id: 'music-listening',
              number: '03',
              title: 'Listening to music',
              description: 'Unwinding with favorite tracks and letting melodies set the mood.',
            },
            {
              id: 'parks',
              number: '04',
              title: 'Walking in parks',
              description: 'Slow strolls outdoors surrounded by trees and calm open air.',
            },
          ],
        },
      },
      nextChapterCta: 'Continue to Achievements',
      backToIndexCta: 'All Chapters',
    },
    achievementsSection: {
      teamProjectLabel: 'Team Project',
      teamProjects: [
        {
          title: 'JetFood',
          description: 'Basics of Information Systems course. A food delivery platform with customer, manager, courier and administrator roles.',
          role: 'My part: database CHECK and UNIQUE constraints, integration of the frontend, backend and database, simulated card payment and refunds.',
          tech: 'Django REST Framework · Angular · TypeScript · SQLite',
          link: { href: 'https://github.com/aiym650/JetFood', label: 'View JetFood on GitHub' },
        },
        {
          title: 'AGD (OniManga)',
          description: 'Web Development course. A web application for a manga store where users browse the catalogue, genres and title details.',
          role: 'My part: setting up the backend.',
          tech: 'Django · Angular · TypeScript',
        },
      ],
      project: {
        categoryLabel: 'Project',
        title: 'A World in Progress',
        description: 'This personal portfolio in three languages. I planned it, directed its design and content, and built it with the help of AI tools, then tested and published it.',
        tech: 'React · TypeScript · Vite · Tailwind CSS',
        linkLabel: 'View source on GitHub',
      },
      kicker: '05. · Achievements',
      heading: 'Achievements',
      description:
        'Beyond academics, I have taken part in different activities, communities and events that have given me opportunities to learn, collaborate with others and gain experience.',
      academic: {
        number: '01.',
        categoryLabel: 'Academic Achievement',
        title: 'Altyn Belgi',
        description:
          'Graduated from Naimanbai School with the Altyn Belgi distinction, a recognition of my academic achievement during school.',
        institutionTag: 'Naimanbai School',
      },
      community: {
        number: '02.',
        title: 'Community & Engagement',
        intro:
          'Being involved in school and university communities has given me opportunities to participate in events, collaborate with others and gain experience beyond the classroom.',
        items: [
          {
            heading: 'School Activities',
            tag: 'Қызғалдақ',
            description:
              "Participated in school events and was involved in the 'Қызғалдақ' school club, taking part in creative and cultural activities.",
          },
          {
            heading: 'University Involvement',
            tag: 'Zhyly Zhurek',
            description:
              "Was a member of 'Zhyly Zhurek', a university organization involved in helping organize and support university events.",
          },
        ],
      },
      volunteering: {
        number: '03.',
        title: 'Volunteering Experience',
        intro:
          'Volunteering has allowed me to take part in large-scale events, contribute to their organization and gain experience working with people in dynamic environments.',
        items: [
          {
            heading: 'Almaty Marathon 2025',
            description:
              'Volunteered at Almaty Marathon 2025, supporting the event and contributing to the experience of participants and visitors.',
          },
          {
            heading: 'Almaty Open 2025',
            description:
              'Volunteered at Almaty Open 2025, a tennis tournament, helping support the event and its activities.',
          },
        ],
      },
      sports: {
        number: '04.',
        title: 'Sports & Teamwork',
        intro:
          'Sports have been a part of my life throughout my school and university years. Through different activities and competitions, I have gained experience in teamwork, discipline and staying active.',
        items: [
          {
            heading: 'School Sports',
            description:
              'Played volleyball during my school years and participated in running competitions.',
          },
          {
            heading: 'University Sports',
            tag: 'KBTU',
            description:
              'Played football at KBTU and participated in internal competitions between university teams.',
          },
        ],
      },
      nextChapterCta: 'Continue to Future Goals',
      backToIndexCta: 'All Chapters',
    },
    futureGoalsSection: {
      kicker: '06. · Future Goals',
      heading: 'Looking ahead, one steady step at a time',
      description:
        'A few honest thoughts about where I hope to grow—academically, creatively, and personally.',
      journalMarginHeading: 'A note on the road ahead',
      journalMarginBody:
        'I do not believe growth needs loud promises. For me, it is about staying curious, caring about what I learn, and letting each stage teach me something real.',
      journalMarginSignOff: 'Written with quiet optimism for the chapters yet to come.',
      items: [
        {
          id: 'professional',
          number: '01.',
          themeLabel: 'Information Systems',
          title: 'Professional Growth',
          description:
            'I want to keep deepening my knowledge in Information Systems and thoughtfully explore opportunities in technology where I can contribute and keep learning.',
        },
        {
          id: 'learning',
          number: '02.',
          themeLabel: 'Curiosity & Craft',
          title: 'Continuous Learning',
          description:
            'I hope to build new skills over time, strengthen my programming foundation, and stay open to discovering unfamiliar areas of study and creativity.',
        },
        {
          id: 'personal',
          number: '03.',
          themeLabel: 'Inner Strength',
          title: 'Personal Development',
          description:
            'I am working toward becoming more confident, independent, and calm in facing new experiences—learning to trust my own pace along the way.',
        },
        {
          id: 'world',
          number: '04.',
          themeLabel: 'Culture & Horizon',
          title: 'Exploring the World',
          description:
            'I would love to learn more about different cultures, languages, and places, broadening my perspective through every new story and encounter.',
        },
      ],
      nextChapterCta: 'Continue to Contact',
      backToIndexCta: 'All Chapters',
    },
    contactSection: {
      kicker: '07. · Contact',
      heading: "Let's Connect",
      description:
        "I'm always open to meaningful conversations, new opportunities, and collaborations. Whether it's about technology, Information Systems, academic projects, or creative ideas, feel free to get in touch.",
      channels: [
        {
          id: 'email',
          label: 'Email',
          actionLabel: 'Send email',
        },
        {
          id: 'github',
          label: 'GitHub',
          actionLabel: 'Open profile',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          actionLabel: 'Open profile',
        },
      ],
      backToTopCta: 'Back to Top',
      backToIndexCta: 'All Chapters',
    },
    footer: {
      privacyHeading: 'Privacy',
      privacyText: 'This site has no accounts or forms, and I added no analytics or advertising. Your language choice is saved only in your browser. Fonts load from Google Fonts and music previews from Apple, so those services, like the hosting provider, may receive technical data such as your IP address.',
      brandNote:
        'A personal and professional portfolio framework built to evolve gracefully over time.',
      sectionsHeading: 'Sections',
      languagesHeading: 'Language',
      copyright: '© 2026 A World in Progress',
    },
    sections: {
      home: {
        id: 'home',
        number: '01.',
        title: 'Home',
        shortTitle: 'Home',
      },
      about: {
        id: 'about',
        number: '02.',
        title: 'About Me',
        shortTitle: 'About',
      },
      education: {
        id: 'education',
        number: '03.',
        title: 'Education',
        shortTitle: 'Education',
      },
      'little-world': {
        id: 'little-world',
        number: '04.',
        title: 'Beyond the Basics',
        shortTitle: 'Beyond the Basics',
      },
      achievements: {
        id: 'achievements',
        number: '05.',
        title: 'Achievements',
        shortTitle: 'Achievements',
      },
      goals: {
        id: 'goals',
        number: '06.',
        title: 'Future Goals',
        shortTitle: 'Future Goals',
      },
      contact: {
        id: 'contact',
        number: '07.',
        title: 'Contact',
        shortTitle: 'Contact',
      },
    },
  },
  kk: {
    meta: {
      siteTitle: 'A World in Progress',
      siteDescription:
        'Алматыдағы ҚБТУ-дың «Ақпараттық жүйелер» мамандығы студенті Айымның білімін, қызығушылықтарын, жетістіктері мен болашақ мақсаттарын қазақ, орыс және ағылшын тілдерінде таныстыратын жеке және академиялық портфолиосы.',
      htmlLang: 'kk',
      skipToContent: 'Негізгі мазмұнға өту',
      languageSwitcherLabel: 'Тілді таңдау',
      openMenuLabel: 'Навигация мәзірін ашу',
      closeMenuLabel: 'Навигация мәзірін жабу',
      primaryNavLabel: 'Негізгі навигация',
      footerNavLabel: 'Портфолио бөлімдері',
      backToTop: 'Жоғарыға оралу',
    },
    header: {
      brand: 'A World in Progress',
      menuHeading: 'Портфолио мазмұны',
    },
    hero: {
      kicker: 'Жеке портфолио',
      title: 'A World in Progress',
      leadText:
        'Менің шағын әлеміме қош келдіңіз. Мен ҚБТУ-дың «Ақпараттық жүйелер» мамандығы бойынша 3-курс студентімін; технологияны, шығармашылықты және дамуыма көмектесетін барлық бағытты зерттеп жүрмін. Бұл сайт менің оқу жолымды, жеке қызығушылықтарымды, жобаларымды және болашақ мақсаттарымды біріктіреді.',
      secondaryCta: 'Байланыс деректері',
      stripItems: [
        {
          index: '01.',
          label: 'Иесінің аты',
          value: 'Айым',
        },
        {
          index: '02.',
          label: 'Бағыт',
          value: 'Ақпараттық жүйелер студенті',
        },
        {
          index: '03.',
          label: 'Орналасуы',
          value: 'Алматы, Қазақстан',
        },
        {
          index: '04.',
          label: 'Тілдер',
          value: 'Қазақша · Русский · English',
        },
      ],
    },
    philosophy: {
      heading: 'Өзім болатын кеңістік',
      body: 'Бұл сайт — менің жолымның көрінісі: үйренетін білімім, жинайтын тәжірибем, маған шабыт беретін мекендер және өзім қалыптасып келе жатқан тұлғам.',
    },
    aboutSection: {
      kicker: '02. · Мен туралы',
      heading: 'Сыртқы бейнеден тереңірек',
      subtitle: 'Оқуым, қызығушылықтарым және өмірге көзқарасым жайлы қысқаша.',
      paragraphs: [
        'Мен Қазақстан-Британ техникалық университетінің (ҚБТУ) «Ақпараттық жүйелер» мамандығы бойынша 3-курс студентімін. Қазіргі уақытта технология, шығармашылық және жеке дамудың тоғысқан тұсын зерттеп жүрмін.',
        'Қызығушылықтарым тек оқу аясымен шектелмейді. Маған ас әзірлеп, жаңа рецепттерді байқап көру, сурет салу, билеу, волейбол ойнау, сондай-ақ фильмдер, дорамалар мен аниме көру ұнайды. Сонымен қатар тілдерді, түрлі мәдениеттерді және тыныш саябақтардан бастап тау мен теңізге дейінгі табиғат сұлулығын танып-білу қызықтырады.',
        'Мен мағыналы тәжірибелерді, білім алу мүмкіндіктерін және әлемге өзге қырынан қарауға көмектесетін сәттерді бағалаймын. Өз қызығушылықтарымды әлі де ашып, дағдыларымды дамытып, өмірдегі бағытымды айқындап келемін.',
      ],
      portraitLabel: 'Жеке фотосурет',
      subsectionHeading: 'Менің әлемімді айқындайтын бірнеше бағыт',
      pillars: [
        {
          number: '01.',
          heading: 'Білім мен ізденіс',
          body: 'Ақпараттық жүйелер саласындағы оқуым мені технология мен бағдарламалау әлемімен таныстырды. Маған жаңа ұғымдарды үйреніп, білімімді біртіндеп кеңейткен ұнайды.',
        },
        {
          number: '02.',
          heading: 'Шығармашылық пен қызығушылықтар',
          body: 'Ас әзірлеу, сурет салу, би, волейбол, кино және түрлі мәдениеттерді зерттеу — өмірімді мазмұнды әрі қызықты ететін сүйікті істерім.',
        },
        {
          number: '03.',
          heading: 'Көзқарас пен даму',
          body: 'Мен мейірімділікті, өзін-өзі дамытуды, жаңа тәжірибені және үнемі үйрену мүмкіндігін жоғары бағалаймын. Өсу — әртүрлі көзқарастарға ашық болудан басталады деп сенемін.',
        },
      ],
      nextChapterCta: 'Білім бөліміне өту',
      backToIndexCta: 'Барлық бөлімдер',
    },
    educationSection: {
      courses: {
        heading: 'Таңдаулы өтілген пәндер',
        items: [
          { title: 'Бағдарламалау принциптері I және II', description: 'Қатарынан өтілген екі курстағы бағдарламалау негіздері.' },
          { title: 'Объектіге бағытталған бағдарламалау және жобалау', description: 'Кластар, объектілер және құрылымды бағдарламаларды жобалау.' },
          { title: 'Алгоритмдер және деректер құрылымдары', description: 'Деректерді ұйымдастыру және есептерді тиімді шешу тәсілдері.' },
          { title: 'Дерекқорлар', description: 'Деректерді модельдеу, реляциялық дерекқорлар және сұраныстар.' },
          { title: 'Веб-әзірлеу', description: 'Сайттар мен веб-қосымшаларды құру принциптері.' },
          { title: 'АТ инфрақұрылымы және компьютерлік желілер', description: 'АТ жүйелері мен компьютерлік желілердің ұйымдастырылуы.' },
          { title: 'Компьютерлік жүйелер архитектурасы', description: 'Компьютерлік жүйелердің құрылымы мен жұмысы.' },
          { title: 'Дискретті құрылымдар', description: 'Информатиканың негізі ретіндегі логика, жиындар және графтар.' },
        ],
      },
      kicker: '03. · Білім',
      heading: 'Оқу мен ізденіске толы даму жолы',
      description:
        'Мектептегі берік іргетас пен «Ақпараттық жүйелер» бағытындағы университеттік кезеңді жалғайтын екі маңызды белес.',
      school: {
        number: '01-кезең',
        stageLabel: 'Мектептегі білім',
        statusText: 'Негізгі белес',
        institution: 'Найманбай мектебі',
        subtitle: 'Орта білім · «Алтын белгі» иегері',
        highlights: [
          {
            label: 'Ерекшелік белгісі',
            value: 'Мектепті «Алтын белгі» үздік аттестатымен аяқтадым',
          },
          {
            label: 'Негіз',
            value: 'Жүйелі оқу дағдысын және білімге деген тұрақты қызығушылықты қалыптастырдым',
          },
        ],
        reflection:
          'Еңбекқорлықты, білімге ұқыптылықты және техникалық бағытқа сенімді қадам басуды үйреткен маңызды бастау.',
      },
      altynBelgiLabel: 'Алтын белгі',
      altynBelgiDescription: '«Алтын белгі» үздік аттестатымен аяқтадым.',
      university: {
        number: '02-кезең',
        stageLabel: 'Университеттік білім',
        statusText: 'Жалғасуда · 3-курс студенті',
        institution: 'Қазақстан-Британ техникалық университеті (ҚБТУ)',
        subtitle: 'Мамандық: Ақпараттық жүйелер · Ағымдағы оқу кезеңі',
        highlights: [
          {
            label: 'Мамандық',
            value: 'Ақпараттық жүйелер',
          },
          {
            label: 'Қазіргі мәртебе',
            value: '3-курс студенті',
          },
        ],
        reflection:
          'ҚБТУ-да технологияны, жүйелі ойлауды және шығармашылық ізденісті ұштастырып, әр семестр сайын кәсіби әрі тұлғалық тұрғыда өсіп келемін.',
      },
      nextChapterCta: '«Негізгіден тыс» бөліміне өту',
      backToIndexCta: 'Барлық бөлімдер',
    },
    beyondTheBasics: {
      kicker: '04. · Негізгіден тыс',
      heading: 'Негізгіден тыс',
      description:
        'Жеке талғамым мен маған ұнайтын дүниелерді көрсететін фильмдер, музыка және күнделікті қызығушылықтар жинағы.',
      favouritesHeading: 'Менің таңдаулыларым',
      closeCardLabel: 'Жабу',
      musicPlayer: {
        previewBadge: '30 сек үзінді',
        playTrackLabel: 'Үзіндіні ойнату',
        pauseTrackLabel: 'Кідірту',
        loadingLabel: 'Үзінді жүктелуде…',
        playbackErrorLabel: 'Ойнату мүмкін болмады',
        previewUnavailableLabel: 'Аудио үзінді қолжетімсіз',
        listenOnOfficialLabel: 'Apple Music-тен тыңдау',
        seekLabel: 'Ойнату уақытын таңдау',
      },
      categories: {
        movies: {
          id: 'movies',
          number: '01.',
          title: 'Фильмдер мен сериалдар',
          listHeading: 'Сүйіктілерім',
          items: [
            { number: '01', title: 'Harry Potter' },
            { number: '02', title: 'Stranger Things' },
            { number: '03', title: 'The Avengers' },
            { number: '04', title: 'The Green Mile' },
          ],
        },
        anime: {
          id: 'anime',
          number: '02.',
          title: 'Аниме',
          listHeading: 'Сүйіктілерім',
          items: [
            { number: '01', title: 'Attack on Titan' },
            { number: '02', title: 'Naruto' },
            { number: '03', title: 'Demon Slayer' },
            { number: '04', title: 'A Silent Voice' },
          ],
        },
        music: {
          id: 'music',
          number: '03.',
          title: 'Музыка',
          listHeading: 'Сүйікті әндерім',
          items: [
            { number: '01', title: 'Reflections', artist: 'The Neighbourhood' },
            { number: '02', title: 'Daddy Issues', artist: 'The Neighbourhood' },
            { number: '03', title: 'Pied Piper', artist: 'BTS' },
            { number: '04', title: 'ABUSE', artist: 'Ninety One' },
            { number: '05', title: 'Is There Someone Else?', artist: 'The Weeknd' },
          ],
        },
        hobbies: {
          id: 'hobbies',
          number: '04.',
          title: 'Хобби мен қызығушылықтар',
          listHeading: 'Маған ұнайтын істер',
          items: [
            {
              id: 'cooking',
              number: '01',
              title: 'Ас әзірлеп, жаңа рецепттер байқап көру',
              description: 'Дәмдерді үйлестіріп, үйде жылы әрі дәмді тағамдар дайындау.',
            },
            {
              id: 'drawing',
              number: '02',
              title: 'Сурет салу',
              description: 'Қағаз бетіне ой мен бейне түсіріп, тыныш шығармашылықпен айналысу.',
            },
            {
              id: 'music-listening',
              number: '03',
              title: 'Музыка тыңдау',
              description: 'Сүйікті әуендермен демалып, көңіл күйге үйлесімді ырғақ табу.',
            },
            {
              id: 'parks',
              number: '04',
              title: 'Саябақтарда серуендеу',
              description: 'Ағаштар арасындағы таза ауада асықпай серуен құру.',
            },
          ],
        },
      },
      nextChapterCta: 'Жетістіктер бөліміне өту',
      backToIndexCta: 'Барлық бөлімдер',
    },
    achievementsSection: {
      teamProjectLabel: 'Командалық жоба',
      teamProjects: [
        {
          title: 'JetFood',
          description: '«Ақпараттық жүйелер негіздері» пәні. Клиент, менеджер, курьер және әкімші рөлдері бар тамақ жеткізу платформасы.',
          role: 'Менің үлесім: дерекқордағы CHECK және UNIQUE шектеулері, фронтенд, бэкенд және дерекқорды біріктіру, картамен төлем мен қаражатты қайтару симуляциясы.',
          tech: 'Django REST Framework · Angular · TypeScript · SQLite',
          link: { href: 'https://github.com/aiym650/JetFood', label: 'GitHub-тағы JetFood жобасы' },
        },
        {
          title: 'AGD (OniManga)',
          description: '«Веб-әзірлеу» пәні. Пайдаланушылар каталогты, жанрларды және туындылар туралы мәліметтерді қарай алатын манга дүкенінің веб-қосымшасы.',
          role: 'Менің үлесім: бэкендті баптау.',
          tech: 'Django · Angular · TypeScript',
        },
      ],
      project: {
        categoryLabel: 'Жоба',
        title: 'A World in Progress',
        description: 'Үш тілдегі жеке портфолио. Мен оны жоспарлап, дизайны мен мазмұнын айқындадым, жасанды интеллект құралдарының көмегімен құрастырып, тестілеп, жарияладым.',
        tech: 'React · TypeScript · Vite · Tailwind CSS',
        linkLabel: 'GitHub-тағы бастапқы код',
      },
      kicker: '05. · Жетістіктер',
      heading: 'Жетістіктер',
      description:
        'Оқудан бөлек, маған жаңа нәрселерді үйренуге, өзгелермен бірлесіп жұмыс істеуге және тәжірибе жинауға мүмкіндік берген түрлі іс-шараларға, қауымдастықтар мен жобаларға қатыстым.',
      academic: {
        number: '01.',
        categoryLabel: 'Академиялық жетістік',
        title: 'Altyn Belgi',
        description:
          'Naimanbai School мектебін мектептегі академиялық жетістігімнің белгісі — Altyn Belgi үздік белгісімен аяқтадым.',
        institutionTag: 'Naimanbai School',
      },
      community: {
        number: '02.',
        title: 'Қауымдастық және белсенділік',
        intro:
          'Мектеп пен университет қауымдастықтарына қатысу маған түрлі іс-шараларға атсалысуға, өзгелермен ынтымақтастықта жұмыс істеуге және оқудан тыс тәжірибе жинауға мүмкіндік берді.',
        items: [
          {
            heading: 'Мектептегі белсенділік',
            tag: 'Қызғалдақ',
            description:
              'Мектеп іс-шараларына қатысып, «Қызғалдақ» мектеп клубында шығармашылық және мәдени бағыттағы шараларға атсалыстым.',
          },
          {
            heading: 'Университеттегі белсенділік',
            tag: 'Zhyly Zhurek',
            description:
              'Университет іс-шараларын ұйымдастыру мен қолдауға атсалысатын «Zhyly Zhurek» университеттік ұйымының мүшесі болдым.',
          },
        ],
      },
      volunteering: {
        number: '03.',
        title: 'Еріктілік тәжірибесі',
        intro:
          'Еріктілік маған ауқымды іс-шараларға қатысып, олардың ұйымдастырылуына үлес қосуға және серпінді ортада адамдармен жұмыс істеу тәжірибесін жинауға мүмкіндік берді.',
        items: [
          {
            heading: 'Almaty Marathon 2025',
            description:
              'Almaty Marathon 2025 жарысында ерікті болып, іс-шараны қолдауға және қатысушылар мен қонақтар үшін жайлы әсер қалдыруға үлес қостым.',
          },
          {
            heading: 'Almaty Open 2025',
            description:
              'Almaty Open 2025 теннис турнирінде ерікті ретінде іс-шара мен оның аясындағы шараларды өткізуге қолдау көрсеттім.',
          },
        ],
      },
      sports: {
        number: '04.',
        title: 'Спорт және командалық жұмыс',
        intro:
          'Спорт мектеп және университет жылдарымда өмірімнің бір бөлігі болды. Түрлі жаттығулар мен жарыстар арқылы командалық жұмыс, тәртіп және белсенді өмір салты дағдыларын дамыттым.',
        items: [
          {
            heading: 'Мектептегі спорт',
            description:
              'Мектеп жылдарында волейбол ойнап, жүгіру жарыстарына қатыстым.',
          },
          {
            heading: 'Университеттегі спорт',
            tag: 'KBTU',
            description:
              'KBTU қабырғасында футбол ойнап, университет командалары арасындағы ішкі жарыстарға қатыстым.',
          },
        ],
      },
      nextChapterCta: 'Болашақ мақсаттар бөліміне өту',
      backToIndexCta: 'Барлық бөлімдер',
    },
    futureGoalsSection: {
      kicker: '06. · Болашақ мақсаттар',
      heading: 'Алдағы күндерге деген байыпты қадамдар',
      description:
        'Оқу, кәсіби ізденіс және тұлғалық даму тұрғысынан қай бағытта өскім келетіні туралы шынайы ойларым.',
      journalMarginHeading: 'Алдағы жол туралы жазба',
      journalMarginBody:
        'Меніңше, өсу үшін биік ұрандар қажет емес. Ең бастысы — қызығушылықты жоғалтпай, үйреніп жүрген ісіңе мұқият қарау және әр кезеңнен шынайы тәжірибе алу.',
      journalMarginSignOff: 'Алдағы жаңа беттерге деген жылы сеніммен жазылды.',
      items: [
        {
          id: 'professional',
          number: '01.',
          themeLabel: 'Ақпараттық жүйелер',
          title: 'Кәсіби даму',
          description:
            'Мен Ақпараттық жүйелер саласындағы білімімді тереңдетіп, технология бағытындағы жаңа мүмкіндіктерді байыппен зерттегім келеді.',
        },
        {
          id: 'learning',
          number: '02.',
          themeLabel: 'Білім мен шеберлік',
          title: 'Үздіксіз білім алу',
          description:
            'Жаңа дағдыларды меңгеріп, бағдарламалау бойынша білімімді жетілдіруді және өзіме бейтаныс тың салаларды ашуды мақсат етемін.',
        },
        {
          id: 'personal',
          number: '03.',
          themeLabel: 'Ішкі жетілу',
          title: 'Тұлғалық даму',
          description:
            'Өзіме деген сенімділікті арттырып, дербестікке үйреніп, жаңа тәжірибелер мен өмірлік жағдайларға ашық болуға тырысамын.',
        },
        {
          id: 'world',
          number: '04.',
          themeLabel: 'Мәдениет пен көкжиек',
          title: 'Әлемді тану',
          description:
            'Әртүрлі мәдениеттер, тілдер мен мекендер туралы көбірек біліп, жаңа таныстықтар мен әсерлер арқылы дүниетанымымды кеңейткім келеді.',
        },
      ],
      nextChapterCta: 'Байланыс бөліміне өту',
      backToIndexCta: 'Барлық бөлімдер',
    },
    contactSection: {
      kicker: '07. · Байланыс',
      heading: 'Байланысайық',
      description:
        'Мазмұнды әңгімелерге, жаңа мүмкіндіктер мен ынтымақтастыққа әрдайым ашықпын. Технологиялар, ақпараттық жүйелер, академиялық жобалар немесе шығармашылық идеялар жайлы болса, еркін хабарласа аласыз.',
      channels: [
        {
          id: 'email',
          label: 'Email',
          actionLabel: 'Хат жазу',
        },
        {
          id: 'github',
          label: 'GitHub',
          actionLabel: 'Профильді ашу',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          actionLabel: 'Профильді ашу',
        },
      ],
      backToTopCta: 'Жоғарыға оралу',
      backToIndexCta: 'Барлық бөлімдер',
    },
    footer: {
      privacyHeading: 'Құпиялылық',
      privacyText: 'Бұл сайтта тіркелгілер мен формалар жоқ, мен аналитика да, жарнама да қоспадым. Таңдалған тіл тек сіздің браузеріңізде сақталады. Қаріптер Google Fonts қызметінен, ал музыка үзінділері Apple қызметінен жүктеледі, сондықтан бұл қызметтер мен хостинг провайдері IP-мекенжай сияқты техникалық деректерді алуы мүмкін.',
      brandNote:
        'Уақыт өте келе бірге дамып, толығып отыратын жеке және кәсіби портфолио негізі.',
      sectionsHeading: 'Бөлімдер',
      languagesHeading: 'Тіл',
      copyright: '© 2026 A World in Progress',
    },
    sections: {
      home: {
        id: 'home',
        number: '01.',
        title: 'Басты бет',
        shortTitle: 'Басты бет',
      },
      about: {
        id: 'about',
        number: '02.',
        title: 'Мен туралы',
        shortTitle: 'Мен туралы',
      },
      education: {
        id: 'education',
        number: '03.',
        title: 'Білім',
        shortTitle: 'Білім',
      },
      'little-world': {
        id: 'little-world',
        number: '04.',
        title: 'Негізгіден тыс',
        shortTitle: 'Негізгіден тыс',
      },
      achievements: {
        id: 'achievements',
        number: '05.',
        title: 'Жетістіктер',
        shortTitle: 'Жетістіктер',
      },
      goals: {
        id: 'goals',
        number: '06.',
        title: 'Болашақ мақсаттар',
        shortTitle: 'Болашақ мақсаттар',
      },
      contact: {
        id: 'contact',
        number: '07.',
        title: 'Байланыс',
        shortTitle: 'Байланыс',
      },
    },
  },
  ru: {
    meta: {
      siteTitle: 'A World in Progress',
      siteDescription:
        'Личное и академическое портфолио Айым, студентки специальности «Информационные системы» КБТУ в Алматы, с разделами об образовании, интересах, достижениях и целях на казахском, русском и английском языках.',
      htmlLang: 'ru',
      skipToContent: 'Перейти к основному содержанию',
      languageSwitcherLabel: 'Выбрать язык',
      openMenuLabel: 'Открыть меню навигации',
      closeMenuLabel: 'Закрыть меню навигации',
      primaryNavLabel: 'Основная навигация',
      footerNavLabel: 'Разделы портфолио',
      backToTop: 'Наверх',
    },
    header: {
      brand: 'A World in Progress',
      menuHeading: 'Содержание портфолио',
    },
    hero: {
      kicker: 'Личное портфолио',
      title: 'A World in Progress',
      leadText:
        'Добро пожаловать в мой небольшой уголок мира. Я учусь на третьем курсе КБТУ по специальности «Информационные системы», исследую технологии, творчество и всё, что помогает мне развиваться. Этот сайт объединяет мой учебный путь, личные интересы, проекты и стремления на будущее.',
      secondaryCta: 'Контакты',
      stripItems: [
        {
          index: '01.',
          label: 'Имя владельца',
          value: 'Айым',
        },
        {
          index: '02.',
          label: 'Направление',
          value: 'Студентка «Информационных систем»',
        },
        {
          index: '03.',
          label: 'Локация',
          value: 'Алматы, Казахстан',
        },
        {
          index: '04.',
          label: 'Языки',
          value: 'Қазақша · Русский · English',
        },
      ],
    },
    philosophy: {
      heading: 'Пространство быть собой',
      body: 'Этот сайт — отражение моего пути: того, чему я учусь, опыта, который собираю, мест, которые меня вдохновляют, и того, каким человеком я становлюсь.',
    },
    aboutSection: {
      kicker: '02. · Обо мне',
      heading: 'Глубже первого взгляда',
      subtitle: 'Немного о моём образовании, увлечениях и взгляде на мир.',
      paragraphs: [
        'Я учусь на третьем курсе Казахстанско-Британского технического университета (КБТУ) по специальности «Информационные системы» и сейчас исследую точку пересечения технологий, творчества и личного развития.',
        'Мои интересы выходят за рамки учёбы. Мне нравится готовить и пробовать новые рецепты, рисовать, танцевать, играть в волейбол, а также открывать для себя фильмы, дорамы и аниме. Ещё меня привлекают языки, разные культуры и красота природы — от тихих парков до гор и моря.',
        'Я ценю осмысленный опыт, возможности учиться и моменты, которые позволяют взглянуть на мир под другим углом. Я всё ещё открываю свои интересы, развиваю навыки и формирую направление, в котором хочу двигаться дальше.',
      ],
      portraitLabel: 'Личная фотография',
      subsectionHeading: 'Несколько граней моего мира',
      pillars: [
        {
          number: '01.',
          heading: 'Образование и любознательность',
          body: 'Учёба на направлении «Информационные системы» познакомила меня с технологиями и программированием. Мне нравится разбираться в новых идеях и постепенно расширять свои знания.',
        },
        {
          number: '02.',
          heading: 'Творчество и интересы',
          body: 'Готовка, рисование, танцы, волейбол, кино и знакомство с разными культурами — всё это наполняет мою жизнь красками и живым интересом.',
        },
        {
          number: '03.',
          heading: 'Взгляд и рост',
          body: 'Я ценю доброту, саморазвитие, новый опыт и возможность постоянно учиться. Верю, что настоящий рост приходит тогда, когда остаёшься открытой разным взглядам.',
        },
      ],
      nextChapterCta: 'Перейти к образованию',
      backToIndexCta: 'Все разделы',
    },
    educationSection: {
      courses: {
        heading: 'Избранные пройденные предметы',
        items: [
          { title: 'Принципы программирования I и II', description: 'Основы программирования в двух последовательных курсах.' },
          { title: 'Объектно-ориентированное программирование и дизайн', description: 'Классы, объекты и проектирование структурированных программ.' },
          { title: 'Алгоритмы и структуры данных', description: 'Способы организации данных и эффективного решения задач.' },
          { title: 'Базы данных', description: 'Моделирование данных, реляционные базы и запросы.' },
          { title: 'Веб-разработка', description: 'Принципы создания сайтов и веб-приложений.' },
          { title: 'ИТ-инфраструктура и компьютерные сети', description: 'Устройство ИТ-систем и компьютерных сетей.' },
          { title: 'Архитектура компьютерных систем', description: 'Строение и работа компьютерных систем.' },
          { title: 'Дискретные структуры', description: 'Логика, множества и графы как основы информатики.' },
        ],
      },
      kicker: '03. · Образование',
      heading: 'Путь учёбы и живого интереса к знаниям',
      description:
        'Две важные главы, соединяющие прочный школьный фундамент с продолжающимся обучением в сфере информационных систем.',
      school: {
        number: 'Этап 01',
        stageLabel: 'Школьное образование',
        statusText: 'Фундаментальная глава',
        institution: 'Школа Найманбай',
        subtitle: 'Среднее образование · Знак отличия «Алтын белгі»',
        highlights: [
          {
            label: 'Отличие',
            value: 'Окончила школу со знаком отличия «Алтын белгі»',
          },
          {
            label: 'Основа',
            value: 'Сформировались дисциплина в учёбе и устойчивый интерес к познанию',
          },
        ],
        reflection:
          'Значимое начало, которое воспитало внимание к деталям, упорство и уверенность для перехода к техническому образованию.',
      },
      altynBelgiLabel: 'Алтын белгі',
      altynBelgiDescription: 'Окончила школу со знаком отличия «Алтын белгі».',
      university: {
        number: 'Этап 02',
        stageLabel: 'Университетское образование',
        statusText: 'В процессе · 3-й курс',
        institution: 'Казахстанско-Британский технический университет (КБТУ)',
        subtitle: 'Специальность: Информационные системы · Текущий этап',
        highlights: [
          {
            label: 'Специальность',
            value: 'Информационные системы',
          },
          {
            label: 'Текущий статус',
            value: 'Студентка третьего курса',
          },
        ],
        reflection:
          'Изучаю технологии, системный подход и творческое решение задач, шаг за шагом развиваясь и открывая новое в КБТУ.',
      },
      nextChapterCta: 'Перейти к разделу «За рамками основного»',
      backToIndexCta: 'Все разделы',
    },
    beyondTheBasics: {
      kicker: '04. · За рамками основного',
      heading: 'За рамками основного',
      description:
        'Коллекция фильмов, музыки и повседневных интересов, отражающих мой личный вкус и то, что мне близко.',
      favouritesHeading: 'Мои фавориты',
      closeCardLabel: 'Закрыть',
      musicPlayer: {
        previewBadge: 'Превью 30 сек',
        playTrackLabel: 'Воспроизвести превью',
        pauseTrackLabel: 'Пауза',
        loadingLabel: 'Загрузка превью…',
        playbackErrorLabel: 'Не удалось воспроизвести',
        previewUnavailableLabel: 'Аудиопревью недоступно',
        listenOnOfficialLabel: 'Слушать в Apple Music',
        seekLabel: 'Перемотать трек',
      },
      categories: {
        movies: {
          id: 'movies',
          number: '01.',
          title: 'Фильмы и сериалы',
          listHeading: 'Мои фавориты',
          items: [
            { number: '01', title: 'Harry Potter' },
            { number: '02', title: 'Stranger Things' },
            { number: '03', title: 'The Avengers' },
            { number: '04', title: 'The Green Mile' },
          ],
        },
        anime: {
          id: 'anime',
          number: '02.',
          title: 'Аниме',
          listHeading: 'Мои фавориты',
          items: [
            { number: '01', title: 'Attack on Titan' },
            { number: '02', title: 'Naruto' },
            { number: '03', title: 'Demon Slayer' },
            { number: '04', title: 'A Silent Voice' },
          ],
        },
        music: {
          id: 'music',
          number: '03.',
          title: 'Музыка',
          listHeading: 'Мои любимые треки',
          items: [
            { number: '01', title: 'Reflections', artist: 'The Neighbourhood' },
            { number: '02', title: 'Daddy Issues', artist: 'The Neighbourhood' },
            { number: '03', title: 'Pied Piper', artist: 'BTS' },
            { number: '04', title: 'ABUSE', artist: 'Ninety One' },
            { number: '05', title: 'Is There Someone Else?', artist: 'The Weeknd' },
          ],
        },
        hobbies: {
          id: 'hobbies',
          number: '04.',
          title: 'Хобби и интересы',
          listHeading: 'То, что мне нравится',
          items: [
            {
              id: 'cooking',
              number: '01',
              title: 'Готовить и пробовать новые рецепты',
              description: 'Экспериментировать на кухне и готовить уютные домашние блюда.',
            },
            {
              id: 'drawing',
              number: '02',
              title: 'Рисование',
              description: 'Переносить идеи на бумагу и находить спокойствие в творчестве.',
            },
            {
              id: 'music-listening',
              number: '03',
              title: 'Слушать музыку',
              description: 'Отдыхать под любимые треки и ловить нужное настроение в мелодиях.',
            },
            {
              id: 'parks',
              number: '04',
              title: 'Прогулки в парках',
              description: 'Неспешные прогулки на свежем воздухе среди тишины и зелени.',
            },
          ],
        },
      },
      nextChapterCta: 'Перейти к достижениям',
      backToIndexCta: 'Все разделы',
    },
    achievementsSection: {
      teamProjectLabel: 'Командный проект',
      teamProjects: [
        {
          title: 'JetFood',
          description: 'Курс «Основы информационных систем». Платформа доставки еды с ролями клиента, менеджера, курьера и администратора.',
          role: 'Моя часть: ограничения CHECK и UNIQUE в базе данных, интеграция фронтенда, бэкенда и базы данных, симуляция оплаты картой и возвратов.',
          tech: 'Django REST Framework · Angular · TypeScript · SQLite',
          link: { href: 'https://github.com/aiym650/JetFood', label: 'JetFood на GitHub' },
        },
        {
          title: 'AGD (OniManga)',
          description: 'Курс «Веб-разработка». Веб-приложение манга-магазина, где можно смотреть каталог, жанры и информацию о тайтлах.',
          role: 'Моя часть: настройка бэкенда.',
          tech: 'Django · Angular · TypeScript',
        },
      ],
      project: {
        categoryLabel: 'Проект',
        title: 'A World in Progress',
        description: 'Личное портфолио на трёх языках. Я спланировала его, определила дизайн и содержание, создала с помощью ИИ-инструментов, протестировала и опубликовала.',
        tech: 'React · TypeScript · Vite · Tailwind CSS',
        linkLabel: 'Исходный код на GitHub',
      },
      kicker: '05. · Достижения',
      heading: 'Достижения',
      description:
        'Помимо учёбы, я принимала участие в различных проектах, сообществах и мероприятиях, которые дали мне возможность учиться, работать в команде и приобретать новый опыт.',
      academic: {
        number: '01.',
        categoryLabel: 'Академическое достижение',
        title: 'Altyn Belgi',
        description:
          'Окончила Naimanbai School со знаком отличия Altyn Belgi — признанием моих академических достижений за время учёбы в школе.',
        institutionTag: 'Naimanbai School',
      },
      community: {
        number: '02.',
        title: 'Сообщества и вовлечённость',
        intro:
          'Участие в школьных и университетских сообществах дало мне возможность быть частью мероприятий, сотрудничать с людьми и получать опыт за пределами учебной аудитории.',
        items: [
          {
            heading: 'Школьная активность',
            tag: 'Қызғалдақ',
            description:
              'Принимала участие в школьных мероприятиях и состояла в школьном клубе «Қызғалдақ», участвуя в творческих и культурных событиях.',
          },
          {
            heading: 'Университетская деятельность',
            tag: 'Zhyly Zhurek',
            description:
              'Была участницей университетской организации «Zhyly Zhurek», помогавшей организовывать и поддерживать университетские мероприятия.',
          },
        ],
      },
      volunteering: {
        number: '03.',
        title: 'Волонтёрский опыт',
        intro:
          'Волонтёрство позволило мне стать частью масштабных событий, внести вклад в их организацию и получить опыт работы с людьми в динамичной среде.',
        items: [
          {
            heading: 'Almaty Marathon 2025',
            description:
              'Была волонтёром на Almaty Marathon 2025, поддерживая проведение мероприятия и помогая участникам и гостям.',
          },
          {
            heading: 'Almaty Open 2025',
            description:
              'Была волонтёром на теннисном турнире Almaty Open 2025, помогая в поддержке самого турнира и его мероприятий.',
          },
        ],
      },
      sports: {
        number: '04.',
        title: 'Спорт и командная работа',
        intro:
          'Спорт сопровождал меня на протяжении школьных и университетских лет. Благодаря тренировкам и соревнованиям я приобрела опыт командной работы, дисциплины и активного образа жизни.',
        items: [
          {
            heading: 'Школьный спорт',
            description:
              'В школьные годы играла в волейбол и участвовала в соревнованиях по бегу.',
          },
          {
            heading: 'Университетский спорт',
            tag: 'KBTU',
            description:
              'Играла в футбол в KBTU и участвовала во внутренних соревнованиях между университетскими командами.',
          },
        ],
      },
      nextChapterCta: 'Перейти к целям на будущее',
      backToIndexCta: 'Все разделы',
    },
    futureGoalsSection: {
      kicker: '06. · Цели на будущее',
      heading: 'Двигаться вперёд в своём спокойном ритме',
      description:
        'Искренние размышления о том, в каком направлении мне хочется расти профессионально и лично.',
      journalMarginHeading: 'Заметка о пути вперёд',
      journalMarginBody:
        'Мне близка мысль, что развитие не нуждается в громких обещаниях. Важнее сохранять любознательность, вдумчиво относиться к делу и позволять каждому этапу приносить настоящий опыт.',
      journalMarginSignOff: 'С тихим оптимизмом о страницах, которые ещё впереди.',
      items: [
        {
          id: 'professional',
          number: '01.',
          themeLabel: 'Информационные системы',
          title: 'Профессиональный рост',
          description:
            'Я хочу углублять свои знания в области информационных систем и постепенно открывать для себя возможности в сфере технологий.',
        },
        {
          id: 'learning',
          number: '02.',
          themeLabel: 'Обучение и практика',
          title: 'Непрерывное обучение',
          description:
            'Я стремлюсь осваивать новые навыки, укреплять знания в программировании и с интересом изучать незнакомые направления.',
        },
        {
          id: 'personal',
          number: '03.',
          themeLabel: 'Внутренняя опора',
          title: 'Личностное развитие',
          description:
            'Я учусь быть увереннее, самостоятельнее и открытой новому опыту — доверяя собственному темпу и пути.',
        },
        {
          id: 'world',
          number: '04.',
          themeLabel: 'Культура и кругозор',
          title: 'Открытие мира',
          description:
            'Мне хочется узнавать больше о разных культурах, языках и местах, расширяя свой взгляд на мир через новые впечатления.',
        },
      ],
      nextChapterCta: 'Перейти к контактам',
      backToIndexCta: 'Все разделы',
    },
    contactSection: {
      kicker: '07. · Контакты',
      heading: 'Будем на связи',
      description:
        'Я всегда открыта к содержательным беседам, новым возможностям и сотрудничеству. Если речь идёт о технологиях, информационных системах, учебных проектах или творческих идеях — буду рада пообщаться.',
      channels: [
        {
          id: 'email',
          label: 'Email',
          actionLabel: 'Написать письмо',
        },
        {
          id: 'github',
          label: 'GitHub',
          actionLabel: 'Открыть профиль',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          actionLabel: 'Открыть профиль',
        },
      ],
      backToTopCta: 'Наверх',
      backToIndexCta: 'Все разделы',
    },
    footer: {
      privacyHeading: 'Конфиденциальность',
      privacyText: 'На сайте нет учётных записей и форм, я не добавляла аналитику и рекламу. Выбранный язык сохраняется только в вашем браузере. Шрифты загружаются из Google Fonts, а музыкальные фрагменты из сервиса Apple, поэтому эти сервисы, как и хостинг-провайдер, могут получать технические данные, например IP-адрес.',
      brandNote:
        'Личное и профессиональное портфолио, спроектированное так, чтобы органично развиваться со временем.',
      sectionsHeading: 'Разделы',
      languagesHeading: 'Язык',
      copyright: '© 2026 A World in Progress',
    },
    sections: {
      home: {
        id: 'home',
        number: '01.',
        title: 'Главная',
        shortTitle: 'Главная',
      },
      about: {
        id: 'about',
        number: '02.',
        title: 'Обо мне',
        shortTitle: 'Обо мне',
      },
      education: {
        id: 'education',
        number: '03.',
        title: 'Образование',
        shortTitle: 'Образование',
      },
      'little-world': {
        id: 'little-world',
        number: '04.',
        title: 'За рамками основного',
        shortTitle: 'За рамками основного',
      },
      achievements: {
        id: 'achievements',
        number: '05.',
        title: 'Достижения',
        shortTitle: 'Достижения',
      },
      goals: {
        id: 'goals',
        number: '06.',
        title: 'Цели на будущее',
        shortTitle: 'Цели на будущее',
      },
      contact: {
        id: 'contact',
        number: '07.',
        title: 'Контакты',
        shortTitle: 'Контакты',
      },
    },
  },
};
