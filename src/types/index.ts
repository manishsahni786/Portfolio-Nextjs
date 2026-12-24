export interface Skill {
  name: string
  level: number
  category:
    | 'backend'
    | 'database'
    | 'frontend'
    | 'devops'
    | 'ai'
    | 'languages'
    | 'integrations'
    | 'aiInfra'
}

export interface Experience {
  company: string
  role: string
  duration: string
  location?: string
  achievements: string[]
  tech: string[]
  logo?: string
}

export interface Project {
  name: string
  description: string
  tech: string[]
  features: string[]
  github: string
  demo?: string
  category: 'backend' | 'ai' | 'fullstack'
  featured: boolean
}

export interface Education {
  degree: string
  institution: string
  year: string
  score?: string
  location?: string
  coursework: string[]
}

export interface Achievement {
  title: string
  organization: string
  description: string
  icon: 'Award' | 'Code2' | 'Rocket'
  tags?: string[]
}
