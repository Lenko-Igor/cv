export const LANGUAGE = {
  EN: "en",
  RU: "ru",
};

export const LEVEL = {
  [LANGUAGE.EN]: {
    PRE_INTERMEDIATE: "Pre-Intermediate (A2)",
    INTERMEDIATE: "Intermediate (B1) · daily communication with customers",
    EXPERT: "Expert",
    NATIVE: "Native",
  },
  [LANGUAGE.RU]: {
    PRE_INTERMEDIATE: "Предпороговый (A2)",
    INTERMEDIATE: "Средний (B1) · ежедневная коммуникация с заказчиками",
    EXPERT: "Эксперт",
    NATIVE: "Родной",
  },
};

export const BLOCK_TITLES = {
  [LANGUAGE.EN]: {
    CONTACTS: "Contacts",
    TECH_SKILLS: "Technical skills",
    ABOUT_MYSELF: "Self presentation",
    EXPERIENCE: "Experience",
    EDUCATION: "Education",
    LANGUAGES: "Languages",
  },
  [LANGUAGE.RU]: {
    CONTACTS: "Контакты",
    TECH_SKILLS: "Технические навыки",
    ABOUT_MYSELF: "Обо мне",
    EXPERIENCE: "Опыт работы",
    EDUCATION: "Образование",
    LANGUAGES: "Языки",
  },
};

export const TITLES = {
  [LANGUAGE.EN]: {
    JOB_TITLE: "Frontend Developer (React, Next.js, TypeScript)",
    LOCATION: "Location",
    PHONE: "Phone",
    EMAIL: "E-mail",
    LINKEDIN: "LinkedIn",
    GITHUB: "GitHub",
    TELEGRAM: "Telegram",
    PROFICIENT_IN: "Proficient in",
    EXPERIENCED_WITH: "Also worked with",
    TOOLING_PRACTICES: "Tooling & practices",
  },
  [LANGUAGE.RU]: {
    JOB_TITLE: "Frontend-разработчик (React, Next.js, TypeScript)",
    LOCATION: "Локация",
    PHONE: "Телефон",
    EMAIL: "Эл.почта",
    LINKEDIN: "LinkedIn",
    GITHUB: "GitHub",
    TELEGRAM: "Telegram",
    PROFICIENT_IN: "Уверенно владею",
    EXPERIENCED_WITH: "Есть опыт работы с",
    TOOLING_PRACTICES: "Инструменты и практики",
  },
};

export const USER = {
  [LANGUAGE.EN]: {
    FIRST_NAME: "Igor",
    LAST_NAME: "Lenko",
    SELF_PRESENTATION: `Frontend developer with 7+ years of commercial experience building scalable web applications with React, Next.js and TypeScript. Led frontend development of several products from architecture to launch (MedTech, HR Tech, Safety Tech, Sports). Mentor of junior developers and active code reviewer. Comfortable communicating directly with customers and translating business requirements into technical solutions.`,
  },
  [LANGUAGE.RU]: {
    FIRST_NAME: "Игорь",
    LAST_NAME: "Ленько",
    SELF_PRESENTATION: `Frontend-разработчик с коммерческим опытом 7+ лет: масштабируемые веб-приложения на React, Next.js и TypeScript. Вёл фронтенд-разработку нескольких продуктов от архитектуры до запуска (MedTech, HR Tech, цифровизация промышленной безопасности, спортивная индустрия). Менторю junior-разработчиков, активно провожу код-ревью. Умею работать напрямую с заказчиком и переводить бизнес-требования в технические решения.`,
  },
};

export const EXPERIENCES = {
  [LANGUAGE.EN]: {
    FLEXI_TECH: {
      period: "September 2025 - Present",
      jobTitle: "Frontend Developer (Next.js, NestJS, Apollo)",
      responsibilities: [
        "Developing and maintaining core modules of a personnel management web application (Next.js, NestJS, Apollo GraphQL)",
        "Collaborating with backend and design teams on API contracts and UI behavior; participating in sprint planning, estimation and task decomposition",
      ],
      achievementTitle: "Achievement",
      achievements: [
        "Delivered several critical features under strict NDA constraints, ensuring high code quality and seamless integration with backend services — stabilized the application's core workflow and improved system reliability",
      ],
    },
    UNiDEV: {
      period: "February 2025 - January 2026 (contract)",
      jobTitle: "Frontend Developer (React, Redux Toolkit)",
      responsibilities: [
        "Built frontend features for an HR management platform (React, Redux Toolkit)",
        "Owned several application modules end-to-end, delivering predictably within 2-week sprints",
      ],
      achievementTitle: "Achievements",
      achievements: [
        "Onboarded into an unfamiliar codebase within the first week and started shipping production code immediately",
        "Introduced detailed task decomposition and pre-implementation technical discussions in the team, significantly reducing the number of bugs reaching production",
      ],
    },
    SOFTTECO: {
      period: "August 2021 - February 2025",
      jobTitle: "Frontend Developer",
      responsibilities: [
        "Led frontend development and launch of several web products across MedTech, Safety Tech and Sports domains; participated in technology stack selection for new projects",
        "Conducted code reviews, estimated tasks, communicated directly with customers, onboarded and mentored new developers",
      ],
      achievementTitle: "Achievements",
      achievements: [
        "MedTech: implemented a real-time WebSocket-based chat that became a key demo feature in the customer's investor presentation",
        "Safety Tech: built an interactive drag-and-drop editor for placing equipment icons on building floor plans in a fire-safety digitization app — praised directly by the client",
        "Sports: proposed and implemented a mock-data strategy enabling parallel frontend/backend development, cutting feature delivery time by ~30%",
      ],
    },
    FREELANCER: {
      period: "January 2020 - August 2021",
      jobTitle: "Frontend Developer (HTML, CSS, JavaScript)",
      responsibilities: [
        "Developed responsive landing pages and browser extensions from scratch based on client requirements",
        "Provided ongoing support: bug fixing and performance optimization of existing projects",
      ],
      achievements: [],
    },
  },
  [LANGUAGE.RU]: {
    FLEXI_TECH: {
      period: "Сентябрь 2025 - по настоящее время",
      jobTitle: "Frontend-разработчик (Next.js, NestJS, Apollo)",
      responsibilities: [
        "Разработка и поддержка ключевых модулей веб-приложения для управления персоналом (Next.js, NestJS, Apollo GraphQL)",
        "Согласование API-контрактов и поведения UI с бэкендом и дизайном; участие в планировании спринтов, оценке и декомпозиции задач",
      ],
      achievementTitle: "Достижение",
      achievements: [
        "Реализовал несколько критически важных функций в условиях строгого NDA, обеспечив высокое качество кода и бесшовную интеграцию с бэкендом, — это стабилизировало ключевые бизнес-процессы приложения и повысило его надежность",
      ],
    },
    UNiDEV: {
      period: "Февраль 2025 - Январь 2026 (контракт)",
      jobTitle: "Frontend-разработчик (React, Redux Toolkit)",
      responsibilities: [
        "Разработка фронтенд-функционала HR-платформы (React, Redux Toolkit)",
        "Полная ответственность (ownership) за несколько модулей приложения, предсказуемая поставка в рамках 2-недельных спринтов",
      ],
      achievementTitle: "Достижения",
      achievements: [
        "Онбордился в незнакомую кодовую базу за первую неделю и сразу начал поставлять продакшн-код",
        "Внедрил в команде детальную декомпозицию задач и предварительное техническое обсуждение, что заметно снизило количество багов, доходящих до продакшена",
      ],
    },
    SOFTTECO: {
      period: "Август 2021 - Февраль 2025",
      jobTitle: "Frontend-разработчик",
      responsibilities: [
        "Вёл фронтенд-разработку и запуск нескольких продуктов в доменах MedTech, цифровизация промышленной безопасности и спорт; участвовал в выборе технологического стека для новых проектов",
        "Проводил код-ревью, оценивал задачи, общался напрямую с заказчиками, онбордил и менторил новых разработчиков",
      ],
      achievementTitle: "Достижения",
      achievements: [
        "MedTech: реализовал чат реального времени на WebSockets — ключевой фича-демо на презентации продукта заказчика перед инвесторами",
        "Промышленная безопасность: разработал интерактивный drag-and-drop-редактор размещения оборудования на поэтажных планах в приложении цифровизации пожарной безопасности — получил прямую благодарность клиента",
        "Спорт: предложил и внедрил стратегию mock-данных для параллельной разработки фронтенда и бэкенда, сократив срок поставки фич примерно на 30%",
      ],
    },
    FREELANCER: {
      period: "Январь 2020 - Август 2021",
      jobTitle: "Frontend-разработчик (HTML, CSS, JavaScript)",
      responsibilities: [
        "Разрабатывал адаптивные лендинги и браузерные расширения с нуля по требованиям заказчиков",
        "Обеспечивал сопровождение: исправление багов и оптимизация производительности существующих проектов",
      ],
      achievements: [],
    },
  },
};

export const EDUCATIONS = {
  [LANGUAGE.EN]: {
    0: {
      name: "RSSchool",
      subject: "Frontend developer JavaScript",
      period: "December 2020 - May 2021",
    },
    1: {
      name: "IT-Academy",
      subject: "Development of web applications on JavaScript",
      period: "July 2020 - November 2020",
    },
    2: {
      name: "IT-Academy",
      subject: "Development of web applications on HTML,CSS and JavaScript",
      period: "February 2020 - June 2020",
    },
  },
  [LANGUAGE.RU]: {
    0: {
      name: "RSSchool",
      subject: "Frontend разработчик JavaScript",
      period: "Декабрь 2020 - Май 2021",
    },
    1: {
      name: "IT-Academy",
      subject: "Разработка веб-приложений на JavaScript",
      period: "Июль 2020 - Ноябрь 2020",
    },
    2: {
      name: "IT-Academy",
      subject: "Разработка веб-приложений на HTML,CSS и JavaScript",
      period: "Февраль 2020 - Июнь 2020",
    },
  },
};
