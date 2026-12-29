export const HERO = {
  greeting: "Hi, I'm",
  name: 'Manish Sahni',
  typingWords: ['Full Stack Developer', 'AI Application Developer', 'MERN Stack Developer', 'Software Engineer'],
  tagline: 'Full Stack / AI Application Developer with 1.8 years of experience building scalable MERN applications and AI-powered agents with LLMs, VLMs & MCP.',
  buttons: {
    projects: { label: 'View Projects', icon: 'ArrowDown' as const },
    resume: { label: 'Download Resume', icon: 'FileDown' as const },
    contact: { label: 'Contact Me', icon: 'Mail' as const },
  },
} as const

export const ABOUT = {
  subtitle: 'Full Stack / AI Application Developer with 1.8 years of experience building scalable MERN applications and local-LLM-powered AI agents.',
  paragraphs: [
    'Full Stack / AI Application Developer with 1.8 years of experience designing and developing scalable web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js), TypeScript, and PostgreSQL. Skilled in building responsive UIs, secure REST APIs, and database-driven applications.',
    'Experienced in delivering an AI-powered automation agent that integrates local vision-language models through the Model Context Protocol (MCP), combining agentic workflows, tool calling, structured JSON output, and GPU-constrained inference optimization, alongside enterprise authentication (JWT, Microsoft SSO, RBAC), Redis caching, Docker, Nginx, CI/CD, and AWS.',
    'Strong foundation in Generative AI, LLMs, prompt engineering, and AI application integration, with a focus on shipping AI features into production Node.js applications, scalable architecture, performance optimization, and enterprise integrations.',
  ],
  focusCards: [
    { icon: 'Code2', title: 'Frontend', desc: 'React.js, Next.js, Redux Toolkit, Tailwind CSS' },
    { icon: 'Database', title: 'Backend', desc: 'Node.js, Express.js, MongoDB, PostgreSQL, Redis' },
    { icon: 'Boxes', title: 'DevOps', desc: 'Docker, AWS, Nginx, CI/CD, GitLab CI' },
    { icon: 'Cpu', title: 'AI / LLM', desc: 'LLMs, VLMs, MCP, Ollama, AI Agents' },
  ],
} as const

export const SKILLS = {
  subtitle: 'An interactive constellation of the languages, frameworks, AI stack, and infrastructure I use to build production-ready applications.',
  categories: [
    { key: 'backend', label: 'Backend' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'languages', label: 'Languages' },
    { key: 'database', label: 'Databases & Caching' },
    { key: 'devops', label: 'Cloud & DevOps' },
    { key: 'integrations', label: 'Auth & Integrations' },
    { key: 'ai', label: 'AI / LLM' },
    { key: 'aiInfra', label: 'AI Infrastructure' },
  ] as const,
} as const

export const ACHIEVEMENTS = {
  subtitle: 'Certifications, awards, and activities beyond day-to-day engineering.',
} as const

export const PROJECTS = {
  subtitle: 'A selection of projects that showcase my technical skills and problem-solving abilities.',
  filters: [
    { key: 'all', label: 'All' },
    { key: 'backend', label: 'Backend' },
    { key: 'ai', label: 'AI' },
    { key: 'fullstack', label: 'Full-Stack' },
  ] as const,
} as const

export const EXPERIENCE = {
  subtitle: 'My professional journey building scalable systems.',
} as const

export const EDUCATION = {
  subtitle: 'My academic background and coursework.',
  courseworkLabel: 'Relevant Coursework',
} as const

export const FOOTER = {
  builtWith: 'Built with Next.js, TypeScript & Framer Motion',
  copyright: (year: number) => `© ${year} Manish Sahni. All rights reserved.`,
} as const

export const LOGO = {
  prefix: '<',
  suffix: ' />',
  tag: 'Manish',
} as const
