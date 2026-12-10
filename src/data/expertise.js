import { Braces, Code2, Database, Server, Wrench } from 'lucide-react'

export const expertiseGroups = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    caption: 'Interfaces, structure et mouvement',
    icon: Code2,
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    caption: 'Logique serveur et API',
    icon: Server,
    skills: ['Node.js', 'PHP / Laravel', 'Java / Spring Boot'],
  },
  {
    id: 'programming',
    title: 'Programming',
    caption: 'Langages et fondamentaux',
    icon: Braces,
    skills: ['JavaScript', 'Java', 'Python', 'Node.js'],
  },
  {
    id: 'database',
    title: 'Database',
    caption: 'Modélisation et requêtes',
    icon: Database,
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    id: 'tools',
    title: 'Tools & Environment',
    caption: 'Le quotidien du développement',
    icon: Wrench,
    skills: ['GitHub', 'Visual Studio Code', 'Android Studio'],
  },
]
