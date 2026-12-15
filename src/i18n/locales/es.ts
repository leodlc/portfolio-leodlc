import type { Translations } from '../types';

export const es: Translations = {
  meta: {
    title: 'Leonardo De La Cadena | Desarrollador Backend Python / Java',
    description:
      'Portfolio de Leonardo De La Cadena, ingeniero de software en Quito: backend con Python y Java, automatización RPA y AWS.',
  },
  nav: {
    ariaLabel: 'Navegación principal',
    about: 'Perfil',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    education: 'Educación',
    contact: 'Contacto',
  },
  languageToggle: {
    label: 'EN',
    ariaLabel: 'Cambiar a inglés',
  },
  hero: {
    greeting: 'Hola, soy',
    role: 'Desarrollador Backend Python / Java',
    summary:
      'Construyo APIs, integraciones y automatizaciones que mueven procesos reales: facturación electrónica, RPA y servicios en AWS.',
    photoAlt: 'Retrato de Leonardo De La Cadena con iluminación magenta y verde',
    primaryCta: 'Contáctame',
    secondaryCta: 'Ver experiencia',
  },
  about: {
    title: 'Perfil profesional',
    paragraphs: [
      'Ingeniero de Software con experiencia en desarrollo backend con Python y Java, automatización de procesos (RPA) y servicios REST.',
      'He desarrollado APIs y scripts en Python con integraciones a AWS, y he mantenido y migrado sistemas empresariales de facturación electrónica. Soy autor de un artículo en SpringerLink sobre seguridad en IoT y me interesan la ciberseguridad y la inteligencia artificial.',
    ],
    stats: [
      { value: '20', label: 'servicios web migrados a Spring Boot y Java 25' },
      { value: '300K', label: 'documentos al día en la plataforma de facturación migrada' },
      { value: '15', label: 'empresas atendidas por el robot RPA de descarga de comprobantes' },
    ],
  },
  experience: {
    title: 'Experiencia',
    techLabel: 'Tecnologías',
    items: [
      {
        id: 'tandicorp',
        company: 'Tandicorp',
        role: 'Desarrollador de Software',
        location: 'Quito, Pichincha',
        period: 'Agosto 2025 – Actualidad',
        highlights: [
          'Migración de 20 servicios web de un backend legacy hacia Spring Boot y Java 25, con AWS (S3, ECS, SQS), como parte de la nueva plataforma de facturación electrónica, que hoy emite cerca de 300 mil documentos al día sin caídas.',
          'API REST en Python que integra el sistema de facturación con un robot RPA que descarga comprobantes de 15 empresas.',
          'Backend en Python y scripts conectados a servicios de AWS.',
          'Mantenimiento y mejora continua de un sistema de facturación electrónica en Java, Mule Stand-alone, ActiveMQ y servicios SOAP.',
          'Mantenimiento y optimización de frontends en .NET Framework y Java PrimeFaces.',
          'Soporte a la automatización de procesos (RPA) con Selenium y HtmlUnit en Python.',
        ],
      },
      {
        id: 'securityData',
        company: 'Security Data',
        role: 'Pasante de Desarrollo e Inteligencia Artificial',
        location: 'Quito, Pichincha',
        period: 'Octubre 2024 – Abril 2025',
        highlights: [
          'Automatización de procesos manuales del área de contabilidad con Python, Flask y Selenium.',
          'Descarga automática de archivos y web scraping de sitios externos.',
        ],
      },
      {
        id: 'uhshops',
        company: 'UHSHOPS S.A.S',
        role: 'Practicante',
        location: 'Quito, Pichincha',
        period: 'Abril 2024 – Septiembre 2024',
        highlights: [
          'Bot de Telegram para notificar tareas, integrado a un sistema de gestión de tareas con Node.js y la API GramJS.',
        ],
      },
    ],
  },
  projects: {
    title: 'Proyectos',
    linkLabel: 'Leer artículo',
    items: [
      {
        id: 'signLanguage',
        title: 'Reconocimiento de lenguaje de señas de Ecuador',
        description:
          'Detección en tiempo real con cámara web usando OpenCV y YOLOv8, con un modelo entrenado en PyTorch.',
      },
      {
        id: 'springerArticle',
        title: 'Artículo en SpringerLink',
        description:
          '"Man-in-the-Middle Attacks on IoT Devices: Message Manipulation and Vulnerabilities in the MQTT Protocol. An Experimental Case Study".',
      },
      {
        id: 'rutaMovil',
        title: 'Ruta Móvil',
        description: 'App de transporte para zonas rurales con Flutter, Node.js, Google Cloud y Google Maps.',
      },
    ],
  },
  skills: {
    title: 'Habilidades técnicas',
    groups: {
      python: 'Python',
      java: 'Java',
      dotnet: '.NET',
      cloud: 'Nube y DevOps',
      databases: 'Bases de datos',
      tools: 'Control de versiones',
      other: 'Otros',
    },
  },
  education: {
    title: 'Educación',
    degree: 'Ingeniería de Software (título de tercer nivel)',
    institution: 'Universidad de las Fuerzas Armadas ESPE',
    location: 'Sangolquí, Pichincha',
    date: 'Agosto 2025',
    languagesTitle: 'Idiomas',
    languages: ['Español (nativo)', 'Inglés (B1)'],
    softSkillsTitle: 'Competencias',
    softSkills: ['Resiliencia', 'Adaptación', 'Trabajo en equipo', 'Compromiso'],
  },
  contact: {
    title: 'Contacto',
    body: 'Busco oportunidades como desarrollador backend o de automatización, en Quito o remoto. Escríbeme y conversemos.',
    emailCta: 'Enviar un correo',
  },
  footer: {
    builtWith: 'Hecho con React y TypeScript.',
  },
};
