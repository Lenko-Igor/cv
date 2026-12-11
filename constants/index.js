export const LANGUAGE = {
  EN: "en",
  RU: "ru",
};

export const LEVEL = {
  [LANGUAGE.EN]: {
    PRE_INTERMEDIATE: "Pre-Intermediate (A2)",
    INTERMEDIATE: "Intermediate (B1)",
    EXPERT: "Expert",
    NATIVE: "Native",
  },
  [LANGUAGE.RU]: {
    PRE_INTERMEDIATE: "Предпрофессиональный (A2)",
    INTERMEDIATE: "Профессиональный (B1)",
    EXPERT: "Эксперт",
    NATIVE: "Родной",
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
    PHONE: "Phone",
    EMAIL: "E-mail",
    LINKEDIN: "LinkedIn",
    TELEGRAM: "Telegram",
    PROFICIENT_IN: "Proficient in",
    EXPERIENCED_WITH: "Experienced with",
  },
  [LANGUAGE.RU]: {
    PHONE: "Телефон",
    EMAIL: "Эл.почта",
    LINKEDIN: "LinkedIn",
    TELEGRAM: "Telegram",
    PROFICIENT_IN: "Уверенно владею",
    EXPERIENCED_WITH: "Есть опыт работы с",
  },
};

export const USER = {
  [LANGUAGE.EN]: {
    FIRST_NAME: "Igor",
    LAST_NAME: "Lenko",
    SELF_PRESENTATION: `Frontend Developer with 6+ years of experience specializing in building 
        scalable web applications using React, Next.js, and TypeScript. Proven track record in 
        optimizing development workflows (reducing dev time by 30%) and mentoring junior developers. 
        Experienced in cross-functional collaboration across diverse domains (MedTech, HR Tech, Sports). 
        Passionate about writing clean, maintainable code and delivering user-centric solutions.`,
  },
  [LANGUAGE.RU]: {
    FIRST_NAME: "Игорь",
    LAST_NAME: "Ленько",
    SELF_PRESENTATION: `Фронтенд-разработчик с опытом работы более 6 лет, специализирующийся на создании 
        масштабируемых веб-приложений на React, Next.js и TypeScript. Имею успешный опыт оптимизации 
        процессов разработки (сокращение времени разработки на 30%) и менторства junior-разработчиков. 
        Обладаю опытом кросс-функционального взаимодействия в различных предметных областях 
        (MedTech, HR Tech, спортивная индустрия). Стремлюсь писать чистый, легко поддерживаемый код и 
        создавать решения, ориентированные на потребности пользователя.`,
  },
};

export const EXPERIENCES = {
  [LANGUAGE.EN]: {
    FLEXI_TECH: {
      period: "September 2025 - Present",
      jobTitle: "Software Engineer (Next.js, Nest.js, Apollo)",
      responsibilities: [
        "Developed and maintained core modules of a complex personnel management web application using Next.js, NestJS, and Apollo GraphQL",
        "Actively participated in Agile ceremonies, including sprint planning, task decomposition, and accurate effort estimation",
      ],
      achievementTitle: "Achievement",
      achievements: ["Successfully delivered critical features under strict NDA constraints, ensuring high code quality and seamless integration with backend services, which stabilized the application's core workflow and improved system reliability"],
    },
    UNiDEV: {
      period: "February 2025 - January 2026",
      jobTitle: "Frontend Developer (React.js)",
      responsibilities: [
        "Developed scalable frontend features for an HR management platform using React.js",
        "Took ownership of specific application modules, ensuring predictable and consistent feature delivery within 2-week Agile sprints",
      ],
      achievementTitle: "Achievements",
      achievements: [
        `- Rapidly onboarded onto the project, mastering technical nuances within the first week and immediately contributing to the codebase`,
        `- Initiated and enforced thorough task decomposition and collaborative technical discussions, resulting in a 50% reduction in production bugs`,
      ],
    },
    SOFTTECO: {
      period: "August 2021 - February 2025",
      jobTitle: "Frontend Developer",
      responsibilities: [
        "Led the frontend development and successful launch of multiple web applications across diverse domains",
        "Conducted code reviews, estimated tasks, and participated in technology stack selection for new projects",
        "Facilitated clear communication between customers and the development team, and onboarded/mentored new developers",
      ],
      achievementTitle: "Achievements",
      achievements: [
        `- MedTech: implemented a real-time online chat using WebSockets, which was a key factor in the customer's successful product presentation to investors`,
        `- Safety Tech: developed an interactive Drag-and-Drop interface for placing equipment icons on building blueprints in a fire safety digitization app, receiving direct praise from the client and positive user feedback`,
        `- Sports: proposed and implemented a mock-data strategy for parallel frontend-backend development, reducing overall feature development time by 30%`,
      ],
    },
    FREELANCER: {
      period: "January 2020 - August 2021",
      jobTitle: "Frontend Developer (HTML, CSS, JavaScript)",
      responsibilities: [
        "Developed responsive landing pages and browser extensions from scratch based on client requirements",
        "Provided ongoing technical support, bug fixing, and performance optimization for existing web projects",
      ],
      achievements: [],
    },
  },
  [LANGUAGE.RU]: {
    FLEXI_TECH: {
      period: "Сентябрь 2025 - по настоящее время",
      jobTitle: "Software engineer (Next.js, Nest.js, Apollo)",
      responsibilities: [
        "Разработка и поддержка ключевых модулей сложного веб-приложения для управления персоналом с использованием Next.js, NestJS и Apollo GraphQL",
        "Активное участие в Agile-церемониях: планирование спринтов, декомпозиция задач и точная оценка трудозатрат",
      ],
      achievementTitle: "Достижение",
      achievements: ["Успешная реализация критически важных функций в условиях строгого NDA. Обеспечение высокого качества кода и бесшовной интеграции с бэкендом, что стабилизировало основные бизнес-процессы приложения и повысило его надежность"],
    },
    UNiDEV: {
      period: "Февраль 2025 - Январь 2026",
      jobTitle: "Frontend разработчик (React.js)",
      responsibilities: [
        "Разработка масштабируемых фронтенд-решений для HR-платформы с использованием React.js",
        "Взятие на себя ответственности (ownership) за ключевые модули приложения, что обеспечило предсказуемую и стабильную поставку функционала в рамках 2-недельных Agile-спринтов",
      ],
      achievementTitle: "Достижения",
      achievements: [
        `- Быстрый онбординг в проект: освоение технических нюансов в течение первой недели и немедленное начало продуктивной работы с кодом`,
        `- Инициация и внедрение практики детальной декомпозиции задач и совместного технического обсуждения, что привело к снижению количества багов в продакшене на 50%`,
      ],
    },
    SOFTTECO: {
      period: "Август 2021 - Февраль 2025",
      jobTitle: "Frontend разработчик",
      responsibilities: [
        "Лидировал фронтенд-разработку и успешный запуск нескольких веб-приложений в различных предметных областях",
        "Проводил код-ревью, оценивал трудозатраты и участвовал в выборе технологического стека для новых проектов",
        "Наладил эффективную коммуникацию между заказчиками и командой разработки, а также занимался онбордингом и менторством новых разработчиков",
      ],
      achievementTitle: "Достижения",
      achievements: [
        `- MedTech: реализовал онлайн-чат в реальном времени с использованием WebSockets, что стало ключевым фактором успешной презентации продукта заказчиком перед инвесторами`,
        `- Безопасность: разработал интерактивный Drag-and-Drop интерфейс для размещения иконок оборудования на поэтажных планах зданий в приложении для цифровизации пожарной безопасности, получив прямую благодарность от клиента и положительные отзывы пользователей`,
        `- Спорт: предложил и внедрил стратегию использования mock-данных для параллельной разработки фронтенда и бэкенда, что сократило общее время разработки фич на 30%`,
      ],
    },
    FREELANCER: {
      period: "Январь 2020 - Август 2021",
      jobTitle: "Frontend разработчик (HTML, CSS, JavaScript)",
      responsibilities: [
        "Разработка адаптивных лендингов и браузерных расширений с нуля в соответствии с требованиями клиентов",
        "Оказание технической поддержки, исправление багов и оптимизация производительности существующих веб-проектов",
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
      period: "Декабрь 2020 - Май 2021",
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
