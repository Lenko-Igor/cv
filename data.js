import { EDUCATIONS, EXPERIENCES, LEVEL, TITLES, USER } from "./constants/index.js"

export const commonInfo = (lg) => ({
  fullName: `${USER[lg].FIRST_NAME} ${USER[lg].LAST_NAME}`,
  avatar: {
    src: './assets/images/igor.png',
    alt: USER[lg].LAST_NAME,
    title: USER[lg].LAST_NAME,
  },
  jobTitle: 'Software Engineer (React.js, Next.js, Nest.js)',
  contacts: [
    {
      title: `${TITLES[lg].PHONE}:`,
      value: '+375 29 363-5859',
      href: 'tel:+375293635859',
    },
    {
      title: `${TITLES[lg].EMAIL}:`,
      value: 'lenkomk20085@gmail.com',
      href: 'mailto:lenkomk20085@gmail.com',
    },
    {
      title: `${TITLES[lg].LINKEDIN}:`,
      value: 'igor-lenko-4315903b',
      href: 'https://www.linkedin.com/in/igor-lenko-4315903b',
      target: '_blank',
    },
    {
      title: `${TITLES[lg].TELEGRAM}:`,
      value: '@IgorL81',
      href: 'https://web.telegram.org',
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
      'React',
      'Next.js',
      'Redux Toolkit',
      'HTML5/CSS3',
      'SCSS',
      'REST API',
      'AJAX',
      'MobX',
      'MUI',
      'Ant Design',
      'Bootstrap',
      'Visual Studio Code',
      'npm',
      'Jira',
      'Git',
      'Bitbucket',
      'Kanban',
      'Scrum',
    ]
  },
  {
    title: TITLES[lg].EXPERIENCED_WITH,
    skills: [
      'Node.js',
      'NestJS',
      'PostgreSQL',
      'Webpack',
      'Vite',
      'React Native',
      'GraphQL (Apollo)',
      'Vue.js',
      'Express.js',
      'Zustand',
      'Azure',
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