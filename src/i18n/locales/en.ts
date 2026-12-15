import type { Translations } from '../types';

export const en: Translations = {
  meta: {
    title: 'Leonardo De La Cadena | Python / Java Backend Developer',
    description:
      'Portfolio of Leonardo De La Cadena, a software engineer in Quito, Ecuador: Python and Java backend, RPA automation and AWS.',
  },
  nav: {
    ariaLabel: 'Main navigation',
    about: 'Profile',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
  },
  languageToggle: {
    label: 'ES',
    ariaLabel: 'Switch to Spanish',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'Python / Java Backend Developer',
    summary:
      'I build APIs, integrations and automations that run real business processes: electronic invoicing, RPA and AWS services.',
    photoAlt: 'Portrait of Leonardo De La Cadena lit in magenta and green',
    primaryCta: 'Get in touch',
    secondaryCta: 'See experience',
  },
  about: {
    title: 'Profile',
    paragraphs: [
      'Software Engineer with experience in backend development with Python and Java, robotic process automation (RPA) and REST services.',
      'I have built Python APIs and scripts integrated with AWS, and maintained and migrated enterprise electronic invoicing systems. I am the author of a SpringerLink paper on IoT security, with an interest in cybersecurity and artificial intelligence.',
    ],
    stats: [
      { value: '20', label: 'web services migrated to Spring Boot and Java 25' },
      { value: '300K', label: 'documents a day on the migrated invoicing platform' },
      { value: '15', label: 'companies served by the RPA bot that downloads tax receipts' },
    ],
  },
  experience: {
    title: 'Experience',
    techLabel: 'Technologies',
    items: [
      {
        id: 'tandicorp',
        company: 'Tandicorp',
        role: 'Software Developer',
        location: 'Quito, Ecuador',
        period: 'August 2025 – Present',
        highlights: [
          'Migrated 20 web services from a legacy backend to Spring Boot and Java 25 on AWS (S3, ECS, SQS), as part of the new electronic invoicing platform, which now issues about 300,000 documents a day with no downtime.',
          'Built a Python REST API that connects the invoicing system with an RPA bot that downloads tax receipts for 15 companies.',
          'Python backend and scripts integrated with AWS services.',
          'Maintenance and continuous improvement of an electronic invoicing system built on Java, Mule Stand-alone, ActiveMQ and SOAP services.',
          'Maintenance and optimization of .NET Framework and Java PrimeFaces frontends.',
          'Support for robotic process automation (RPA) with Selenium and HtmlUnit in Python.',
        ],
      },
      {
        id: 'securityData',
        company: 'Security Data',
        role: 'Development and Artificial Intelligence Intern',
        location: 'Quito, Ecuador',
        period: 'October 2024 – April 2025',
        highlights: [
          'Automated manual accounting processes with Python, Flask and Selenium.',
          'Automatic file downloads and web scraping of external sites.',
        ],
      },
      {
        id: 'uhshops',
        company: 'UHSHOPS S.A.S',
        role: 'Intern',
        location: 'Quito, Ecuador',
        period: 'April 2024 – September 2024',
        highlights: [
          'Telegram bot for task notifications, integrated into a task management system with Node.js and the GramJS API.',
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    linkLabel: 'Read the paper',
    items: [
      {
        id: 'signLanguage',
        title: 'Ecuadorian Sign Language Recognition',
        description: 'Real-time webcam detection using OpenCV and YOLOv8, with a model trained in PyTorch.',
      },
      {
        id: 'springerArticle',
        title: 'SpringerLink paper',
        description:
          '"Man-in-the-Middle Attacks on IoT Devices: Message Manipulation and Vulnerabilities in the MQTT Protocol. An Experimental Case Study".',
      },
      {
        id: 'rutaMovil',
        title: 'Ruta Móvil',
        description:
          'Transport app for rural areas built with Flutter, Node.js, Google Cloud and Google Maps.',
      },
    ],
  },
  skills: {
    title: 'Technical skills',
    groups: {
      python: 'Python',
      java: 'Java',
      dotnet: '.NET',
      cloud: 'Cloud and DevOps',
      databases: 'Databases',
      tools: 'Version control',
      other: 'Other',
    },
  },
  education: {
    title: 'Education',
    degree: "Bachelor's degree in Software Engineering",
    institution: 'Universidad de las Fuerzas Armadas ESPE',
    location: 'Sangolquí, Ecuador',
    date: 'August 2025',
    languagesTitle: 'Languages',
    languages: ['Spanish (native)', 'English (B1)'],
    softSkillsTitle: 'Strengths',
    softSkills: ['Resilience', 'Adaptability', 'Teamwork', 'Commitment'],
  },
  contact: {
    title: 'Contact',
    body: "I'm looking for backend or automation roles, in Quito or remote. Drop me a line and let's talk.",
    emailCta: 'Send an email',
  },
  footer: {
    builtWith: 'Built with React and TypeScript.',
  },
};
