export type Category = 'Coding / Programming' | 'Graphic Design' | 'Video Editing' | 'Others'
export type Filter = 'All' | Category

export const filters: Filter[] = [
  'All',
  'Coding / Programming',
  'Graphic Design',
  'Video Editing',
  'Others',
]

export type Project = {
  title: string
  description: string
  category: Category
  tags: string[]
  images?: string[]
  videoUrl?: string
}

export const projects: Project[] = [
  {
    title: 'E-Commerce Platform Redesign',
    description:
      'Led the frontend migration of a legacy e-commerce system to a modern Next.js framework, resulting in a 40% improvement in PageSpeed scores.',
    category: 'Coding / Programming',
    tags: ['Next.js', 'React', 'TailwindCSS'],
    images: [],
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  }
]
