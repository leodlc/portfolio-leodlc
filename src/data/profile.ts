import type { ExperienceId, ProjectId, SkillGroupId } from '../i18n/types';

/** Language-neutral data: identity, links and technology lists. */
export const profile = {
  name: 'Leonardo De La Cadena',
  initials: 'LDC',
  email: 'leodlcm2@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/leonardo-de-la-cadena-0550612a9/',
    github: 'https://github.com/leodlc',
  },
} as const;

export const experienceTech: Record<ExperienceId, readonly string[]> = {
  tandicorp: [
    'Python',
    'Java 25',
    'Spring Boot',
    'REST',
    'SOAP',
    'ActiveMQ',
    'Mule ESB',
    'Selenium',
    'PostgreSQL',
    'Oracle',
    'AWS',
    'Docker',
  ],
  securityData: ['Python', 'Flask', 'Selenium', 'Web scraping'],
  uhshops: ['Node.js', 'GramJS', 'Telegram API'],
};

export interface ProjectMeta {
  tech: readonly string[];
  url?: string;
}

export const projectMeta: Record<ProjectId, ProjectMeta> = {
  signLanguage: { tech: ['Python', 'OpenCV', 'YOLOv8', 'PyTorch'] },
  springerArticle: {
    tech: ['IoT', 'MQTT', 'Security'],
    url: 'https://link.springer.com/chapter/10.1007/978-3-032-11494-5_15',
  },
  rutaMovil: { tech: ['Flutter', 'Node.js', 'Google Cloud', 'Google Maps'] },
};

export const skillGroups: Record<SkillGroupId, readonly string[]> = {
  python: ['REST APIs', 'Flask', 'Selenium', 'Web scraping', 'AWS SDK', 'OpenCV', 'PyTorch', 'YOLOv8'],
  java: ['Spring Boot', 'Mule ESB', 'Apache ActiveMQ', 'SOAP', 'REST', 'PrimeFaces'],
  dotnet: ['ASP.NET', 'WCF', 'LINQ'],
  cloud: ['AWS S3', 'AWS SQS', 'AWS ECS', 'Docker', 'Linux (Ubuntu)'],
  databases: ['PostgreSQL', 'Oracle', 'SQL', 'NoSQL'],
  tools: ['Git', 'Git Flow', 'Pull Requests'],
  other: ['Node.js', 'Flutter', 'React'],
};
