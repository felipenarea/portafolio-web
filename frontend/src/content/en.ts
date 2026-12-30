import type { es } from './es.ts'

export const en: typeof es = {
  languageName: 'English',
  brand: 'Felipe Narea',
  pages: {
    home: 'Home',
    projects: 'Projects',
    buildingCodeCase: 'Building code language',
    stack: 'Stack',
    experience: 'Career',
    howIWork: 'How I work',
    services: 'Services',
    about: 'About me',
    contact: 'Contact',
    privacy: 'Privacy',
  },
  header: {
    skip: 'Skip to content',
    menu: 'Menu',
    nav: 'Main',
    language: 'Language',
    useDark: 'Use dark theme',
    useLight: 'Use light theme',
  },
  footer: {
    location: 'Felipe Narea, Santiago, Chile',
  },
  contactBand: {
    title: 'Shall we talk about your project?',
    action: 'Write to me',
  },
  home: {
    title: 'I turn complex business rules into software',
    lead: 'Software engineer in Santiago, Chile. I understand the business, design the system and build it.',
    seeProjects: 'See projects',
    downloadCv: 'Download CV',
    mainCase: {
      figure: '8 out of 8',
      figureLabel: 'test projects',
      label: 'Main case',
      title: 'What if a building code could be executed?',
      text: 'A language in Spanish for writing building rules, and an engine that checks them. It got every project’s compliance right. In two, it did not show every element at fault.',
      link: 'Read the case',
    },
    also: {
      title: 'Also',
      label: 'In progress',
      heading: 'How is this site built?',
      text: 'The decisions, the patterns and the mistakes made while building it.',
      meta: 'Personal project, 2026. Django, React, PostgreSQL',
    },
    business: {
      title: 'Businesses I have had to understand',
      construction: 'Construction',
      constructionText: 'When a house complies with a rule, and which element breaks it.',
      retail: 'Retail',
      finance: 'Finance',
      pending: '[PENDING: what I can tell]',
    },
    degree: {
      title: 'What is an “ingeniero civil informático”?',
      text: 'It is a long-cycle Chilean degree. It combines software engineering with training in management and business processes.',
    },
    current: {
      title: 'Currently',
      text: 'I am designing this site before coding it with Django and React, two technologies I am learning.',
      date: 'December 2026',
    },
  },
  caseIndex: { label: 'Parts of the case', title: 'In this case' },
  caseFacts: {
    context: 'Context',
    year: 'Year',
    role: 'Role',
    technologies: 'Technologies',
  },
  notFound: 'This page does not exist',
}
