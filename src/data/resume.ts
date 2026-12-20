export type Locale = "en" | "ru";

export type SkillCategoryId = "frontend" | "state" | "workflow" | "backend";

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  location: Record<Locale, string>;
  summary: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  stack: string[];
  current?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  stack: string[];
  links?: {
    label: string;
    url: string;
  }[];
}

export interface EducationItem {
  id: string;
  institution: Record<Locale, string>;
  degree: Record<Locale, string>;
  period: Record<Locale, string>;
}

export interface SkillGroup {
  id: SkillCategoryId;
  title: Record<Locale, string>;
  primary: string[];
  secondary: string[];
}

export const PROFILE_CONFIG = {
  domain: "dark-melord.com",
  name: {
    en: "Nikita Stashulenok",
    ru: "Никита Сташулёнок",
  },
  handle: "DaRK_MeLoRD",
  email: "nstashylenok@mail.ru",
  github: "https://github.com/NikitaStashulenok",
  // TODO: Replace with your exact LinkedIn and Telegram URLs
  linkedin: "https://www.linkedin.com/in/nikita-stashulenok/",
  telegram: "https://t.me/DaRK_MeLoRD",
  location: {
    en: "Minsk, Belarus · Remote",
    ru: "Минск, Беларусь · Удалённо",
  },
};

export const UI_COPY: Record<
  Locale,
  {
    nav: {
      experience: string;
      skills: string;
      projects: string;
      education: string;
    };
    statusBadge: string;
    headline: string;
    subheadline: string;
    summary: string;
    actions: {
      copyEmail: string;
      copiedEmail: string;
      printPdf: string;
      github: string;
      linkedin: string;
      telegram: string;
    };
    metrics: { value: string; label: string; detail: string }[];
    sections: {
      experience: string;
      experienceSubtitle: string;
      skills: string;
      skillsSubtitle: string;
      projects: string;
      projectsSubtitle: string;
      education: string;
      languages: string;
      contactTitle: string;
      contactSubtitle: string;
    };
    skillFilters: {
      all: string;
      frontend: string;
      state: string;
      workflow: string;
      backend: string;
    };
    currentTag: string;
    languages: { name: string; level: string; note: string }[];
    footerNote: string;
  }
> = {
  en: {
    nav: {
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      education: "Education",
    },
    statusBadge: "Frontend Engineer @ Resliv",
    headline: "Frontend Engineer building fast, maintainable web applications.",
    subheadline:
      "Next.js · React · TypeScript · Redux Toolkit · OpenSpec (SDD)",
    summary:
      "Frontend-focused Software Engineer with 4+ years of commercial experience across modern React/Next.js interfaces and full-stack Node.js systems. I specialize in scalable UI architecture, predictable state management with Redux Toolkit & RTK Query, Core Web Vitals optimization, and Spec-Driven Development with OpenSpec to ship reliable features rapidly.",
    actions: {
      copyEmail: "Copy Email",
      copiedEmail: "Copied!",
      printPdf: "Save PDF",
      github: "GitHub",
      linkedin: "LinkedIn",
      telegram: "Telegram",
    },
    metrics: [
      {
        value: "4+ yrs",
        label: "Commercial Experience",
        detail: "Frontend & Full-Stack JS/TS",
      },
      {
        value: "Next.js",
        label: "Production UI Stack",
        detail: "App Router, SSR/SSG, RSC & TS",
      },
      {
        value: "OpenSpec",
        label: "Spec-Driven Workflow",
        detail: "Structured specs & AI-assisted dev",
      },
      {
        value: "Full-Stack",
        label: "End-to-End Fluency",
        detail: "Node.js, PostgreSQL, REST & AWS",
      },
    ],
    sections: {
      experience: "Experience",
      experienceSubtitle:
        "Building production frontend architectures and scalable full-stack platforms.",
      skills: "Technical Stack",
      skillsSubtitle:
        "Core technologies I use daily, paired with strong full-stack foundations.",
      projects: "Featured Projects",
      projectsSubtitle:
        "Commercial fintech platforms and open-source engineering explorations.",
      education: "Education",
      languages: "Languages",
      contactTitle: "Let's build something solid.",
      contactSubtitle:
        "Open to discussing frontend architecture, Next.js/React opportunities, and challenging product engineering roles.",
    },
    skillFilters: {
      all: "All",
      frontend: "Frontend",
      state: "State & Data",
      workflow: "Workflow & QA",
      backend: "Backend & Platform",
    },
    currentTag: "Present",
    languages: [
      {
        name: "Russian",
        level: "Native",
        note: "Full professional fluency",
      },
      {
        name: "English",
        level: "B1 · Intermediate",
        note: "Technical docs, code reviews & team communication",
      },
    ],
    footerNote: "Built with Next.js, TypeScript & Tailwind CSS · Hosted on GitHub Pages",
  },
  ru: {
    nav: {
      experience: "Опыт",
      skills: "Навыки",
      projects: "Проекты",
      education: "Образование",
    },
    statusBadge: "Frontend Engineer @ Resliv",
    headline:
      "Frontend-инженер, создающий быстрые и масштабируемые веб-приложения.",
    subheadline:
      "Next.js · React · TypeScript · Redux Toolkit · OpenSpec (SDD)",
    summary:
      "Frontend-разработчик с 4+ годами коммерческого опыта создания современных интерфейсов на React/Next.js и full-stack систем на Node.js. Специализируюсь на масштабируемой архитектуре UI, предсказуемом управлении состоянием (Redux Toolkit & RTK Query), оптимизации производительности (Core Web Vitals) и Spec-Driven Development с OpenSpec для стабильной и быстрой доставки фич.",
    actions: {
      copyEmail: "Скопировать Email",
      copiedEmail: "Скопировано!",
      printPdf: "Сохранить PDF",
      github: "GitHub",
      linkedin: "LinkedIn",
      telegram: "Telegram",
    },
    metrics: [
      {
        value: "4+ года",
        label: "Коммерческий опыт",
        detail: "Frontend и Full-Stack JS/TS",
      },
      {
        value: "Next.js",
        label: "Основной UI-стек",
        detail: "App Router, SSR/SSG, RSC и TS",
      },
      {
        value: "OpenSpec",
        label: "Spec-Driven подход",
        detail: "Спецификации и AI-assisted dev",
      },
      {
        value: "Full-Stack",
        label: "Понимание бэкенда",
        detail: "Node.js, PostgreSQL, REST и AWS",
      },
    ],
    sections: {
      experience: "Опыт работы",
      experienceSubtitle:
        "Проектирование production frontend-архитектуры и масштабируемых full-stack платформ.",
      skills: "Технологический стек",
      skillsSubtitle:
        "Основные технологии в ежедневной работе плюс уверенный full-stack фундамент.",
      projects: "Ключевые проекты",
      projectsSubtitle:
        "Коммерческая финтех-платформа и пет-проекты с упором на системное программирование.",
      education: "Образование",
      languages: "Языки",
      contactTitle: "Открыт к новым задачам и проектам.",
      contactSubtitle:
        "Буду рад обсудить задачи по фронтенд-архитектуре, разработке на Next.js/React и сложные продуктовые вызовы.",
    },
    skillFilters: {
      all: "Все",
      frontend: "Frontend",
      state: "State & Data",
      workflow: "Инструменты и QA",
      backend: "Backend и DevOps",
    },
    currentTag: "Текущая позиция",
    languages: [
      {
        name: "Русский",
        level: "Родной",
        note: "Свободное владение",
      },
      {
        name: "Английский",
        level: "B1 · Intermediate",
        note: "Техническая документация, code review и командная коммуникация",
      },
    ],
    footerNote: "Собрано на Next.js, TypeScript и Tailwind CSS · Размещено на GitHub Pages",
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "resliv",
    company: "Resliv",
    companyUrl: "https://resliv.com",
    current: true,
    role: {
      en: "Frontend Engineer (Next.js / React)",
      ru: "Frontend-разработчик (Next.js / React)",
    },
    period: {
      en: "2024 — Present",
      ru: "2024 — Наст. время",
    },
    location: {
      en: "Minsk · Hybrid / Remote",
      ru: "Минск · Гибрид / Удалённо",
    },
    summary: {
      en: "Developing production client web applications with Next.js, React, TypeScript, and Redux Toolkit, utilizing Spec-Driven Development (OpenSpec) for high-velocity, predictable delivery.",
      ru: "Разработка production веб-приложений на Next.js, React, TypeScript и Redux Toolkit с применением Spec-Driven Development (OpenSpec) для предсказуемой и быстрой поставки функциональности.",
    },
    highlights: {
      en: [
        "Architected and delivered responsive web applications with Next.js (App Router, SSR/SSG, Server Components) and React + TypeScript, optimizing bundle splitting and Core Web Vitals (LCP, CLS, INP).",
        "Designed scalable client and server-state layers using Redux Toolkit (RTK) and RTK Query with typed API contracts, normalized caching, and optimistic UI updates.",
        "Adopted Spec-Driven Development (SDD) with OpenSpec — writing structured feature, UI-state, and edge-case specifications before implementation to keep product requirements, engineers, and AI coding workflows aligned.",
        "Built reusable, accessible UI components (WCAG/keyboard navigation, responsive mobile-first layouts) and complex multi-step forms powered by React Hook Form and Zod validation.",
        "Strengthened frontend reliability through strict TypeScript/ESLint standards, automated testing (Vitest/Jest, Playwright), code reviews, and CI/CD pipelines.",
      ],
      ru: [
        "Проектировал и разрабатывал веб-приложения на Next.js (App Router, SSR/SSG, Server Components) и React + TypeScript, оптимизируя code splitting и показатели Core Web Vitals (LCP, CLS, INP).",
        "Выстроил масштабируемое управление состоянием и данными на Redux Toolkit (RTK) и RTK Query с типизированными контрактами API, кешированием и optimistic UI-обновлениями.",
        "Внедрил Spec-Driven Development (SDD) с OpenSpec — подготовка структурированных спецификаций фич, состояний UI и граничных случаев до написания кода для синхронизации требований, команды и AI-инструментов.",
        "Создавал переиспользуемые доступные UI-компоненты (a11y, навигация с клавиатуры, mobile-first вёрстка) и сложные многошаговые формы на React Hook Form + Zod.",
        "Повысил стабильность фронтенда за счёт строгого TypeScript/ESLint, автотестов (Vitest/Jest, Playwright), code review и CI/CD пайплайнов.",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "OpenSpec",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "Playwright",
      "Vitest",
      "CI/CD",
    ],
  },
  {
    id: "etacarsystems",
    company: "EtaCarSystems",
    role: {
      en: "Full Stack Software Engineer (Node.js + React)",
      ru: "Full-Stack разработчик (Node.js + React)",
    },
    period: {
      en: "Aug 2021 — Nov 2023",
      ru: "Авг 2021 — Ноя 2023",
    },
    location: {
      en: "Minsk, Belarus",
      ru: "Минск, Беларусь",
    },
    summary: {
      en: "Built and scaled commercial web and cross-platform applications across React frontend and Node.js backend, contributing to system architecture and mentoring junior engineers.",
      ru: "Разрабатывал и масштабировал коммерческие веб- и кроссплатформенные приложения на React и Node.js, участвовал в архитектурных решениях и менторил junior-разработчиков.",
    },
    highlights: {
      en: [
        "Developed full-cycle web applications using React, Redux, TypeScript/JavaScript on the client and Node.js (Express, Sails.js) on the server.",
        "Implemented complex UI integrations, form logic, biometric authentication flows, and responsive mobile-first layouts in HTML5/CSS3/SCSS.",
        "Participated in architectural discussions alongside product managers and designers to design scalable, maintainable system modules.",
        "Built authentication/authorization workflows, cron jobs, background workers, and third-party API integrations with PostgreSQL and MongoDB.",
        "Led code reviews, upheld engineering standards, mentored junior developers, and contributed to cross-platform mobile delivery via Capacitor.",
      ],
      ru: [
        "Разрабатывал веб-приложения полного цикла на React, Redux, TypeScript/JavaScript на фронтенде и Node.js (Express, Sails.js) на бэкенде.",
        "Реализовывал сложные UI-интеграции, логику форм, биометрическую аутентификацию и адаптивную mobile-first вёрстку (HTML5/CSS3/SCSS).",
        "Участвовал в архитектурных обсуждениях с продакт-менеджерами и дизайнерами для выработки масштабируемых и поддерживаемых решений.",
        "Разрабатывал потоки аутентификации и авторизации, cron-задачи, фоновые воркеры и интеграции со сторонними сервисами (PostgreSQL, MongoDB).",
        "Проводил code review, поддерживал стандарты разработки, менторил junior-разработчиков и участвовал в кроссплатформенной мобильной разработке на Capacitor.",
      ],
    },
    stack: [
      "React",
      "Redux",
      "Redux Thunk",
      "TypeScript",
      "JavaScript",
      "SCSS",
      "Node.js",
      "Sails.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Capacitor",
      "AWS",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: {
      en: "Frontend & UI",
      ru: "Frontend и UI",
    },
    primary: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 / CSS3 / SCSS",
    ],
    secondary: [
      "SSR / SSG / RSC",
      "Responsive & Mobile-First",
      "Design Systems",
      "Accessibility (a11y)",
      "Core Web Vitals",
      "Biometric Auth UI",
    ],
  },
  {
    id: "state",
    title: {
      en: "State, Forms & Data",
      ru: "Состояние, формы и данные",
    },
    primary: [
      "Redux Toolkit (RTK)",
      "RTK Query",
      "React Hook Form",
      "Zod",
      "REST APIs",
    ],
    secondary: [
      "Redux / Redux Thunk",
      "Axios",
      "Optimistic UI",
      "Normalized Caching",
      "OpenAPI / Swagger",
    ],
  },
  {
    id: "workflow",
    title: {
      en: "Engineering, AI & QA",
      ru: "Процессы, AI и качество",
    },
    primary: [
      "OpenSpec (SDD)",
      "Git / GitHub",
      "Vitest / Jest",
      "Playwright",
      "CI/CD (GitHub Actions)",
    ],
    secondary: [
      "ESLint / Prettier",
      "Code Review & Mentoring",
      "Spec-Driven AI Workflows",
      "Postman",
      "Agile / Scrum / Kanban",
    ],
  },
  {
    id: "backend",
    title: {
      en: "Backend & Platform",
      ru: "Backend и инфраструктура",
    },
    primary: [
      "Node.js",
      "Express / Sails.js",
      "PostgreSQL",
      "MongoDB",
      "Auth & JWT Flows",
    ],
    secondary: [
      "WaterlineORM",
      "Cron & Background Workers",
      "Capacitor (Mobile)",
      "AWS",
      "Linux",
      "EJS",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "diversyfund",
    title: "DiversyFund",
    badge: {
      en: "Commercial · FinTech / Real Estate",
      ru: "Коммерческий · FinTech / Недвижимость",
    },
    description: {
      en: "Real estate investment web and mobile platform enabling retail investors to track portfolios, analyze yields, and complete verified funding flows.",
      ru: "Веб- и мобильная платформа для инвестиций в недвижимость с аналитикой портфеля, управлением инвестициями и верифицированными платёжными потоками.",
    },
    highlights: {
      en: [
        "Contributed across client-side and server-side architecture, delivering core platform modules focused on stability and scalability.",
        "Integrated investment analytics dashboards and portfolio management tools to improve investor decision-making.",
        "Implemented third-party fintech integrations including Persona (KYC), Plaid (banking), and HubSpot (CRM).",
        "Supported cross-platform mobile application development with Capacitor to ensure consistent UX across web and mobile.",
      ],
      ru: [
        "Участвовал в проектировании клиентской и серверной архитектуры, реализовал ключевые модули с фокусом на надёжность и масштабируемость.",
        "Интегрировал инструменты инвестиционной аналитики и управления портфелем для принятия пользовательских решений.",
        "Реализовал финтех-интеграции с Persona (KYC), Plaid (банковские счета) и HubSpot (CRM).",
        "Участвовал в разработке мобильного приложения на Capacitor, обеспечивая единый UX между вебом и мобильной версией.",
      ],
    },
    stack: [
      "React",
      "Redux",
      "Redux Thunk",
      "TypeScript",
      "SCSS",
      "Node.js (Sails)",
      "WaterlineORM",
      "PostgreSQL",
      "Capacitor",
      "Persona",
      "Plaid",
      "HubSpot",
      "AWS",
    ],
  },
  {
    id: "codecrafters-rust",
    title: "Git & POSIX Shell from Scratch",
    badge: {
      en: "Open-Source · Systems Fundamentals",
      ru: "Open-Source · Системный фундамент",
    },
    description: {
      en: "Low-level re-implementations of core developer tools (Git internals and a POSIX-compliant shell) written in Rust to deepen understanding of storage, processes, and tooling.",
      ru: "Низкоуровневая реализация базовых инструментов разработчика (внутреннее устройство Git и POSIX shell) на Rust для глубокого понимания процессов и систем.",
    },
    highlights: {
      en: [
        "Implemented Git plumbing commands, object hashing/compression, and tree/commit structures.",
        "Built a custom command-line shell supporting builtins, PATH resolution, quoting, and process execution.",
      ],
      ru: [
        "Реализовал базовые команды Git, хеширование/сжатие объектов и структуры деревьев/коммитов.",
        "Собрал собственный CLI-шелл с поддержкой встроенных команд, поиска в PATH, парсинга и запуска процессов.",
      ],
    },
    stack: ["Rust", "Git Internals", "POSIX Shell", "CLI", "Systems"],
    links: [
      {
        label: "codecrafters-git-rust",
        url: "https://github.com/NikitaStashulenok/codecrafters-git-rust",
      },
      {
        label: "codecrafters-shell-rust",
        url: "https://github.com/NikitaStashulenok/codecrafters-shell-rust",
      },
    ],
  },
  {
    id: "firebase-analytics",
    title: "Firebase Web Analytics Toolkit",
    badge: {
      en: "Open-Source · Web Analytics",
      ru: "Open-Source · Веб-аналитика",
    },
    description: {
      en: "JavaScript telemetry and event-tracking prototypes built around Firebase Analytics for capturing product funnels and user behavior insights.",
      ru: "Инструменты и прототипы веб-телеметрии и трекинга событий на базе Firebase Analytics для анализа продуктовых метрик и поведения пользователей.",
    },
    highlights: {
      en: [
        "Structured custom event tracking pipelines for client-side web applications.",
        "Focused on lightweight instrumentation with minimal impact on runtime UI performance.",
      ],
      ru: [
        "Структурировал сбор кастомных продуктовых событий в клиентских веб-приложениях.",
        "Обеспечил легковесную интеграцию без заметного влияния на производительность интерфейса.",
      ],
    },
    stack: ["JavaScript", "Firebase Analytics", "Web Telemetry", "Event Tracking"],
    links: [
      {
        label: "analytics-firebase",
        url: "https://github.com/NikitaStashulenok/analytics-firebase",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "bsuir",
    institution: {
      en: "Belarusian State University of Informatics and Radioelectronics (BSUIR)",
      ru: "Белорусский государственный университет информатики и радиоэлектроники (БГУИР)",
    },
    degree: {
      en: "Bachelor's Degree in Software Engineering",
      ru: "Бакалавриат · Программная инженерия",
    },
    period: {
      en: "Sept 2023 — Jun 2027",
      ru: "Сен 2023 — Июн 2027",
    },
  },
  {
    id: "mgtk",
    institution: {
      en: "Minsk Government Technological College",
      ru: "Минский государственный технологический колледж",
    },
    degree: {
      en: "Secondary Professional Education in Software Technology",
      ru: "Среднее специальное образование · Программное обеспечение информационных технологий",
    },
    period: {
      en: "Sept 2019 — Jun 2023",
      ru: "Сен 2019 — Июн 2023",
    },
  },
];
