import { EDUCATIONS, EXPERIENCES, LEVEL, TITLES, USER } from "./constants/index.js"

export const commonInfo = (lg) => ({
  fullName: `${USER[lg].FIRST_NAME} ${USER[lg].LAST_NAME}`,
  avatar: {
    src: './assets/images/avatar.jpg',
    alt: USER[lg].LAST_NAME,
    title: USER[lg].LAST_NAME,
  },
  jobTitle: TITLES[lg].JOB_TITLE,
  contacts: [
    {
      title: `${TITLES[lg].LOCATION}:`,
      value: lg === 'en' ? 'Belarus · Remote-ready' : 'Беларусь · готов к удалённой работе',
    },
    {
      title: `${TITLES[lg].PHONE}:`,
      value: '+375 29 363-58-59',
      href: 'tel:+375293635859',
    },
    {
      title: `${TITLES[lg].EMAIL}:`,
      value: 'lenkomk20085@gmail.com',
      href: 'mailto:lenkomk20085@gmail.com',
    },
    {
      title: `${TITLES[lg].LINKEDIN}:`,
      value: 'linkedin.com/in/igor-lenko-4315903b',
      href: 'https://www.linkedin.com/in/igor-lenko-4315903b',
      target: '_blank',
    },
    {
      title: `${TITLES[lg].GITHUB}:`,
      value: 'github.com/lenko-igor',
      href: 'https://github.com/lenko-igor',
      target: '_blank',
    },
    {
      title: `${TITLES[lg].TELEGRAM}:`,
      value: '@IgorL81',
      href: 'https://t.me/IgorL81',
      target: '_blank',
    }
  ],
})

export const techSkills = (lg) => ([
  {
    title: TITLES[lg].PROFICIENT_IN,
    skills: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5 / CSS3',
      'SCSS',
      'React',
      'Next.js',
      'Redux Toolkit',
      'MobX',
      'Zustand',
      'REST API',
      'GraphQL (Apollo)',
      'WebSockets',
      'MUI',
      'Ant Design',
      'Bootstrap',
    ]
  },
  {
    title: TITLES[lg].EXPERIENCED_WITH,
    skills: [
      'Node.js',
      'NestJS',
      'Express.js',
      'PostgreSQL',
      'React Native',
      'Vue.js',
      'Azure',
    ]
  },
  {
    title: TITLES[lg].TOOLING_PRACTICES,
    skills: [
      'Webpack',
      'Vite',
      'npm',
      'Git',
      'Bitbucket',
      'ESLint',
      'Prettier',
      'Jest',
      'Jira',
      'Scrum',
      'Kanban',
      'Code review',
      'Mentoring',
    ]
  },
])

export const selfPresentation = (lg) => USER[lg].SELF_PRESENTATION

export const experience = (lg) => ([
  {
    company: 'FlexiTech',
    period: EXPERIENCES[lg].FLEXI_TECH.period,
    jobTitle: EXPERIENCES[lg].FLEXI_TECH.jobTitle,
    responsibilities: EXPERIENCES[lg].FLEXI_TECH.responsibilities,
    achievementTitle: EXPERIENCES[lg].FLEXI_TECH.achievementTitle,
    achievements: EXPERIENCES[lg].FLEXI_TECH.achievements,
  },
  {
    company: 'UNiDEV',
    period: EXPERIENCES[lg].UNiDEV.period,
    jobTitle: EXPERIENCES[lg].UNiDEV.jobTitle,
    responsibilities: EXPERIENCES[lg].UNiDEV.responsibilities,
    achievementTitle: EXPERIENCES[lg].UNiDEV.achievementTitle,
    achievements: EXPERIENCES[lg].UNiDEV.achievements,
  },
  {
    company: 'Softteco',
    period: EXPERIENCES[lg].SOFTTECO.period,
    jobTitle: EXPERIENCES[lg].SOFTTECO.jobTitle,
    responsibilities: EXPERIENCES[lg].SOFTTECO.responsibilities,
    achievementTitle: EXPERIENCES[lg].SOFTTECO.achievementTitle,
    achievements: EXPERIENCES[lg].SOFTTECO.achievements,
  },
  {
    company: 'Freelancer',
    period: EXPERIENCES[lg].FREELANCER.period,
    jobTitle: EXPERIENCES[lg].FREELANCER.jobTitle,
    responsibilities: EXPERIENCES[lg].FREELANCER.responsibilities,
    achievements: EXPERIENCES[lg].FREELANCER.achievements,
  }
])

export const languages = (lg) => ([
  { name: 'English', level: LEVEL[lg].INTERMEDIATE },
  { name: 'Russian', level: LEVEL[lg].NATIVE },
])

export const educations = (lg) => ([
  {
    name: 'RSSchool',
    subject: EDUCATIONS[lg][0].subject,
    period: EDUCATIONS[lg][0].period,
  },
  {
    name: 'IT-Academy',
    subject: EDUCATIONS[lg][1].subject,
    period: EDUCATIONS[lg][1].period,
  },
  {
    name: 'IT-Academy',
    subject: EDUCATIONS[lg][2].subject,
    period: EDUCATIONS[lg][2].period,
  },
])
