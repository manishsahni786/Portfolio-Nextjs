import type { UniverseCategory, UniverseCategoryId, UniverseSkill } from '@/types/skills-universe'

/**
 * Project name keys used for relatedProjects — match display names in projects.ts
 * so panel links can scroll to #projects without inventing routes.
 */
export const PROJECT_LINKS = {
  campaign: 'Campaign Tool & Event Booth Backend',
  ondc: 'ONDC SRV Specifications',
  ccai: 'CCAI Chatbot Backend',
  toolvault: 'Utility ToolVault',
  davinci: 'AI Video Editor — DaVinci Resolve Agent',
  planit: 'PlanIt Super Admin Backend',
} as const

function distributeOrbits(skills: Omit<UniverseSkill, 'orbit'>[], radius = 1.75): UniverseSkill[] {
  const n = skills.length
  return skills.map((s, i) => {
    const theta = (i / n) * Math.PI * 2
    const height = ((i % 3) - 1) * 0.18
    return { ...s, orbit: [theta, radius, height] as [number, number, number] }
  })
}

export const UNIVERSE_CATEGORIES: UniverseCategory[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    shortLabel: 'Backend',
    description:
      'Core professional focus — designing scalable Node.js services, REST APIs, background workers, and secure authentication flows.',
    color: '#22d3ee',
    accentColor: '#67e8f9',
    position: [0, 0.15, 4.4],
    skills: distributeOrbits(
      [
        {
          id: 'nodejs',
          name: 'Node.js',
          categoryId: 'backend',
          description: 'Server-side JavaScript runtime used to build production APIs and background services.',
          experience:
            'Primary runtime across Campaign Tool, PlanIt, ToolVault, CCAI, and the DaVinci Resolve AI Editor backends.',
          relatedProjects: [
            PROJECT_LINKS.campaign,
            PROJECT_LINKS.planit,
            PROJECT_LINKS.toolvault,
            PROJECT_LINKS.davinci,
          ],
          level: 'professional',
        },
        {
          id: 'express',
          name: 'Express.js',
          categoryId: 'backend',
          description: 'Minimal Node.js framework for HTTP routing, middleware, and REST API structure.',
          experience:
            'Built Express services for Campaign Tool, PlanIt Super Admin, and ToolVault’s local API layer.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit, PROJECT_LINKS.toolvault],
          level: 'professional',
        },
        {
          id: 'typescript-backend',
          name: 'TypeScript',
          categoryId: 'backend',
          description: 'Typed JavaScript used for safer API contracts, shared models, and maintainable services.',
          experience:
            'Used across enterprise backends and AI tooling for schema-validated request/response flows.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit, PROJECT_LINKS.davinci],
          level: 'professional',
        },
        {
          id: 'rest-apis',
          name: 'REST APIs',
          categoryId: 'backend',
          description: 'HTTP resource design, validation, documentation, and consistent error handling.',
          experience:
            'Designed and documented REST APIs for marketing automation, SaaS admin platforms, and AI tool endpoints.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit, PROJECT_LINKS.ondc],
          level: 'professional',
        },
        {
          id: 'bullmq',
          name: 'BullMQ',
          categoryId: 'backend',
          description: 'Redis-backed job queue for asynchronous and background task processing.',
          experience:
            'Used in Campaign Tool & EventBooth to move bulk email, analytics, and high-volume work into background workers.',
          relatedProjects: [PROJECT_LINKS.campaign],
          level: 'professional',
        },
        {
          id: 'redis-backend',
          name: 'Redis',
          categoryId: 'backend',
          description: 'In-memory store used for caching, queues, and low-latency shared state.',
          experience:
            'Powered BullMQ queues and caching layers in Campaign Tool and PlanIt for faster API responses.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit],
          level: 'professional',
        },
        {
          id: 'authentication',
          name: 'Authentication',
          categoryId: 'backend',
          description: 'Identity, session, and access-control patterns for protected APIs and apps.',
          experience:
            'Implemented JWT, RBAC, Google OAuth, and Microsoft SSO across internal and enterprise applications.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit],
          level: 'professional',
        },
        {
          id: 'oauth2',
          name: 'OAuth 2.0',
          categoryId: 'backend',
          description: 'Industry-standard authorization framework for delegated access and SSO.',
          experience:
            'Integrated OAuth 2.0 / OpenID Connect flows including Azure AD SSO for Campaign Tool.',
          relatedProjects: [PROJECT_LINKS.campaign],
          level: 'professional',
        },
      ],
      1.9,
    ),
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    shortLabel: 'Frontend',
    description:
      'Building responsive interfaces with React and modern styling — from portfolio surfaces to desktop utility UIs.',
    color: '#818cf8',
    accentColor: '#a5b4fc',
    position: [4.2, 0.35, 1.4],
    skills: distributeOrbits([
      {
        id: 'react',
        name: 'React.js',
        categoryId: 'frontend',
        description: 'Component-driven UI library for interactive web and desktop frontends.',
        experience:
          'Built ToolVault’s React UI and payment/checkout interfaces in full-stack applications.',
        relatedProjects: [PROJECT_LINKS.toolvault],
        level: 'professional',
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        categoryId: 'frontend',
        description: 'React framework used for production web apps with routing and optimized delivery.',
        experience:
          'Used to build this portfolio and other React-based web experiences with App Router patterns.',
        relatedProjects: [],
        level: 'project',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        categoryId: 'frontend',
        description: 'Core language for browser logic, tooling scripts, and Node.js applications.',
        experience: 'Daily language across backend services, Electron apps, and interactive frontends.',
        relatedProjects: [PROJECT_LINKS.toolvault, PROJECT_LINKS.ondc],
        level: 'professional',
      },
      {
        id: 'typescript-frontend',
        name: 'TypeScript',
        categoryId: 'frontend',
        description: 'Typed JavaScript for safer UI state, props, and shared contracts with APIs.',
        experience:
          'Applied alongside React and Node.js for typed components and API client boundaries.',
        relatedProjects: [PROJECT_LINKS.toolvault, PROJECT_LINKS.davinci],
        level: 'professional',
      },
      {
        id: 'redux',
        name: 'Redux',
        categoryId: 'frontend',
        description: 'Predictable state management for complex client-side application state.',
        experience: 'Used Redux Toolkit patterns for structured client state in React applications.',
        relatedProjects: [PROJECT_LINKS.toolvault],
        level: 'project',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        categoryId: 'frontend',
        description: 'Utility-first CSS framework for fast, consistent UI styling.',
        experience: 'Styled ToolVault’s dark/light themes and this portfolio’s responsive layout.',
        relatedProjects: [PROJECT_LINKS.toolvault],
        level: 'professional',
      },
      {
        id: 'axios',
        name: 'Axios',
        categoryId: 'frontend',
        description: 'HTTP client for browser and Node.js API requests.',
        experience: 'Used for client-side API communication in React and Electron utility workflows.',
        relatedProjects: [PROJECT_LINKS.toolvault],
        level: 'project',
      },
      {
        id: 'html5',
        name: 'HTML5',
        categoryId: 'frontend',
        description: 'Semantic markup foundation for accessible web interfaces.',
        experience: 'Used across portfolio and React applications for structure and accessibility.',
        relatedProjects: [],
        level: 'professional',
      },
      {
        id: 'css3',
        name: 'CSS3',
        categoryId: 'frontend',
        description: 'Styling, layout, and responsive design for modern UIs.',
        experience: 'Applied with Tailwind and custom CSS for responsive, dark-themed interfaces.',
        relatedProjects: [PROJECT_LINKS.toolvault],
        level: 'professional',
      },
    ]),
  },
  {
    id: 'databases',
    title: 'Database Engineering',
    shortLabel: 'Databases',
    description:
      'Working with document and relational stores, ORMs, and caching layers for production data access.',
    color: '#3b82f6',
    accentColor: '#93c5fd',
    position: [2.6, -0.25, -3.6],
    skills: distributeOrbits(
      [
        {
          id: 'mongodb',
          name: 'MongoDB',
          categoryId: 'databases',
          description: 'Document database used for flexible application data models.',
          experience:
            'Primary data store for Campaign Tool & EventBooth lead capture and campaign workflows.',
          relatedProjects: [PROJECT_LINKS.campaign],
          level: 'professional',
        },
        {
          id: 'postgresql',
          name: 'PostgreSQL',
          categoryId: 'databases',
          description: 'Relational database for structured multi-tenant and transactional data.',
          experience:
            'Used with Prisma in PlanIt Super Admin for organization, subscription, and tenant data.',
          relatedProjects: [PROJECT_LINKS.planit],
          level: 'professional',
        },
        {
          id: 'mysql',
          name: 'MySQL',
          categoryId: 'databases',
          description: 'Relational database commonly used in web application backends.',
          experience: 'Applied in full-stack and legacy PHP application contexts for structured data.',
          relatedProjects: [],
          level: 'project',
        },
        {
          id: 'redis-db',
          name: 'Redis',
          categoryId: 'databases',
          description: 'In-memory data store for caching, rate limiting, and job queues.',
          experience:
            'Caching and distributed rate limiting in PlanIt; queue backing store in Campaign Tool.',
          relatedProjects: [PROJECT_LINKS.planit, PROJECT_LINKS.campaign],
          level: 'professional',
        },
        {
          id: 'mongoose',
          name: 'Mongoose',
          categoryId: 'databases',
          description: 'MongoDB ODM for schema modeling and validation in Node.js.',
          experience: 'Modeled Campaign Tool data and validated MongoDB documents in Express services.',
          relatedProjects: [PROJECT_LINKS.campaign],
          level: 'professional',
        },
        {
          id: 'prisma',
          name: 'Prisma',
          categoryId: 'databases',
          description: 'Type-safe ORM for relational databases with generated client APIs.',
          experience: 'Used with PostgreSQL in PlanIt Super Admin for typed data access.',
          relatedProjects: [PROJECT_LINKS.planit],
          level: 'professional',
        },
      ],
      1.7,
    ),
  },
  {
    id: 'ai',
    title: 'AI Engineering',
    shortLabel: 'AI & Agents',
    description:
      'Local LLMs, MCP tool calling, and agentic workflows — mixing shipped project work with ongoing experimentation.',
    color: '#c084fc',
    accentColor: '#d8b4fe',
    position: [-2.6, 0.45, -3.6],
    skills: distributeOrbits([
      {
        id: 'ollama',
        name: 'Ollama',
        categoryId: 'ai',
        description: 'Local LLM / VLM runtime for on-device inference without cloud APIs.',
        experience:
          'Ran Qwen3-VL locally for the DaVinci Resolve AI Editor’s two-pass video analysis pipeline.',
        relatedProjects: [PROJECT_LINKS.davinci],
        level: 'professional',
      },
      {
        id: 'mcp',
        name: 'MCP',
        categoryId: 'ai',
        description: 'Model Context Protocol for exposing tools that agents can call safely.',
        experience:
          'Exposed 28 tool-calling endpoints over MCP for the DaVinci Resolve AI editing agent.',
        relatedProjects: [PROJECT_LINKS.davinci],
        level: 'professional',
      },
      {
        id: 'rag',
        name: 'RAG',
        categoryId: 'ai',
        description: 'Retrieval-augmented generation using embeddings and semantic search.',
        experience:
          'Explored through self-directed learning — embeddings, similarity search, and vector-backed retrieval concepts.',
        relatedProjects: [],
        level: 'learning',
      },
      {
        id: 'langchain',
        name: 'LangChain',
        categoryId: 'ai',
        description: 'Framework for composing LLM chains, tools, and retrieval workflows.',
        experience: 'Ongoing learning and experimentation for structuring LLM application pipelines.',
        relatedProjects: [],
        level: 'learning',
      },
      {
        id: 'langgraph',
        name: 'LangGraph',
        categoryId: 'ai',
        description: 'Graph-based orchestration for multi-step agent workflows.',
        experience: 'Exploring agent graphs and stateful workflows alongside custom MCP-based agents.',
        relatedProjects: [],
        level: 'learning',
      },
      {
        id: 'llm-integration',
        name: 'LLM Integration',
        categoryId: 'ai',
        description: 'Wiring language models into applications with structured outputs and controls.',
        experience:
          'Integrated local VLMs with Zod-validated structured output and human-in-the-loop approval.',
        relatedProjects: [PROJECT_LINKS.davinci],
        level: 'professional',
      },
      {
        id: 'local-ai',
        name: 'Local AI Models',
        categoryId: 'ai',
        description: 'Running and optimizing models on constrained local hardware.',
        experience:
          'Optimized inference on a 4 GB GPU with context budgeting, frame downscaling, and graceful fallbacks.',
        relatedProjects: [PROJECT_LINKS.davinci],
        level: 'professional',
      },
      {
        id: 'ai-workflows',
        name: 'AI Workflow Automation',
        categoryId: 'ai',
        description: 'Planning, approval, execution, and verification loops for agentic systems.',
        experience:
          'Built plan → approve → execute → verify workflows for automated DaVinci Resolve edits.',
        relatedProjects: [PROJECT_LINKS.davinci],
        level: 'professional',
      },
    ]),
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    shortLabel: 'Cloud & DevOps',
    description:
      'Containerization, cloud hosting, reverse proxies, and CI/CD for reliable deployments.',
    color: '#38bdf8',
    accentColor: '#7dd3fc',
    position: [-4.2, -0.15, 1.4],
    skills: distributeOrbits(
      [
        {
          id: 'aws',
          name: 'AWS',
          categoryId: 'cloud',
          description: 'Cloud services for compute and object storage (EC2, S3).',
          experience:
            'Deployed and maintained applications on AWS EC2 and used S3 for secure file storage.',
          relatedProjects: [PROJECT_LINKS.campaign],
          level: 'professional',
        },
        {
          id: 'docker',
          name: 'Docker',
          categoryId: 'cloud',
          description: 'Containerization for consistent local and production environments.',
          experience:
            'Dockerized Campaign Tool and PlanIt services as part of deployment and CI pipelines.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit],
          level: 'professional',
        },
        {
          id: 'nginx',
          name: 'NGINX',
          categoryId: 'cloud',
          description: 'Reverse proxy and web server for routing and TLS termination.',
          experience: 'Used as reverse proxy in deployment setups for Node.js applications.',
          relatedProjects: [],
          level: 'professional',
        },
        {
          id: 'cicd',
          name: 'CI/CD',
          categoryId: 'cloud',
          description: 'Automated test and deploy pipelines for safer releases.',
          experience:
            'Integrated GitLab CI/CD with Jest, Supertest, and Husky for Campaign Tool and PlanIt.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit],
          level: 'professional',
        },
        {
          id: 'linux',
          name: 'Linux',
          categoryId: 'cloud',
          description: 'Server environments for running and operating Node.js services.',
          experience: 'Operated Linux-based EC2 instances and container hosts for deployed apps.',
          relatedProjects: [],
          level: 'professional',
        },
        {
          id: 'deployment',
          name: 'Deployment',
          categoryId: 'cloud',
          description: 'Shipping applications reliably with containers, CI, and cloud hosting.',
          experience:
            'Streamlined deployment reliability with Docker and automated pipelines for enterprise backends.',
          relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.planit],
          level: 'professional',
        },
        {
          id: 'vercel',
          name: 'Vercel',
          categoryId: 'cloud',
          description: 'Platform for deploying Next.js and frontend applications.',
          experience: 'Used for hosting and shipping this Next.js portfolio.',
          relatedProjects: [],
          level: 'project',
        },
      ],
      1.7,
    ),
  },
  {
    id: 'integrations',
    title: 'Enterprise Integrations',
    shortLabel: 'Integrations',
    description:
      'Connecting backends to enterprise identity, CRM, and marketing platforms via APIs and webhooks.',
    color: '#2dd4bf',
    accentColor: '#5eead4',
    position: [0, -0.2, -4.4],
    skills: distributeOrbits([
      {
        id: 'eloqua',
        name: 'Oracle Eloqua',
        categoryId: 'integrations',
        description: 'Marketing automation platform with Custom Data Objects for campaign data.',
        experience:
          'Automated metadata sync and campaign configuration via Eloqua CDOs in Campaign Tool.',
        relatedProjects: [PROJECT_LINKS.campaign],
        level: 'professional',
      },
      {
        id: 'salesforce',
        name: 'Salesforce',
        categoryId: 'integrations',
        description: 'CRM platform for leads, contacts, and sales workflows.',
        experience:
          'Synced booth interactions and attendees to Salesforce Leads/Contacts using jsforce.',
        relatedProjects: [PROJECT_LINKS.campaign],
        level: 'professional',
      },
      {
        id: 'azure-ad',
        name: 'Azure AD',
        categoryId: 'integrations',
        description: 'Microsoft identity platform for enterprise SSO and directory access.',
        experience: 'Implemented Azure AD SSO with OpenID Connect for Campaign Tool authentication.',
        relatedProjects: [PROJECT_LINKS.campaign],
        level: 'professional',
      },
      {
        id: 'msal',
        name: 'MSAL',
        categoryId: 'integrations',
        description: 'Microsoft Authentication Library for acquiring tokens against Azure AD.',
        experience: 'Used @azure/msal-node with openid-client for secure identity federation.',
        relatedProjects: [PROJECT_LINKS.campaign],
        level: 'professional',
      },
      {
        id: 'oauth-integrations',
        name: 'OAuth',
        categoryId: 'integrations',
        description: 'Delegated authorization for third-party and enterprise identity providers.',
        experience: 'Integrated Google OAuth 2.0 and Microsoft SSO across internal applications.',
        relatedProjects: [PROJECT_LINKS.campaign],
        level: 'professional',
      },
      {
        id: 'api-integration',
        name: 'API Integration',
        categoryId: 'integrations',
        description: 'Connecting external services through authenticated HTTP APIs.',
        experience:
          'Integrated Eloqua, Salesforce, payment gateways, Firebase, and ONDC specification tooling.',
        relatedProjects: [PROJECT_LINKS.campaign, PROJECT_LINKS.ccai, PROJECT_LINKS.ondc],
        level: 'professional',
      },
      {
        id: 'webhooks',
        name: 'Webhooks',
        categoryId: 'integrations',
        description: 'Event-driven callbacks from external services into application backends.',
        experience:
          'Handled payment verification and transaction webhooks for Stripe and Razorpay flows.',
        relatedProjects: [],
        level: 'professional',
      },
      {
        id: 'third-party',
        name: 'Third-party Services',
        categoryId: 'integrations',
        description: 'Working with external SaaS APIs, SDKs, and platform-specific tooling.',
        experience:
          'Connected Firebase for CCAI, Stripe/Razorpay for payments, and DaVinci Resolve scripting APIs.',
        relatedProjects: [PROJECT_LINKS.ccai, PROJECT_LINKS.davinci],
        level: 'professional',
      },
    ]),
  },
]

export const ALL_UNIVERSE_SKILLS: UniverseSkill[] = UNIVERSE_CATEGORIES.flatMap((c) => c.skills)

export const CATEGORY_BY_ID: Record<UniverseCategoryId, UniverseCategory> = Object.fromEntries(
  UNIVERSE_CATEGORIES.map((c) => [c.id, c]),
) as Record<UniverseCategoryId, UniverseCategory>

export const SKILL_BY_ID: Record<string, UniverseSkill> = Object.fromEntries(
  ALL_UNIVERSE_SKILLS.map((s) => [s.id, s]),
)

export const FILTER_OPTIONS: { id: 'all' | UniverseCategoryId; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'databases', label: 'Databases' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'integrations', label: 'Integrations' },
]

/** World-space position for a skill orbiting its category */
export function getSkillWorldPosition(
  category: UniverseCategory,
  skill: UniverseSkill,
): [number, number, number] {
  const [theta, radius, height] = skill.orbit ?? [0, 1.7, 0]
  const [cx, cy, cz] = category.position
  return [cx + Math.cos(theta) * radius, cy + height, cz + Math.sin(theta) * radius]
}
