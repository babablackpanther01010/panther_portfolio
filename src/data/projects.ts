export interface Project {
  id: string
  title: string
  description: string
  github: string
}

export const projects: Project[] = [
  {
    id: 'alpha',
    title: 'Project Alpha',
    description: 'AI-powered application',
    github: 'https://github.com',
  },
  {
    id: 'beta',
    title: 'Project Beta',
    description: 'Full Stack Web Platform',
    github: 'https://github.com',
  },
  {
    id: 'gamma',
    title: 'Project Gamma',
    description: 'Data Engineering Pipeline',
    github: 'https://github.com',
  },
  {
    id: 'delta',
    title: 'Project Delta',
    description: 'Open Source Contribution',
    github: 'https://github.com',
  },
]

export const technologies = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Node.js',
  'Python',
  'PostgreSQL',
  'Docker',
  'AWS',
  'GraphQL',
]
