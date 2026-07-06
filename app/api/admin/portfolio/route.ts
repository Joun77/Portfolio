import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { projects } from '@/lib/portfolio-data'

export async function GET() {
  return NextResponse.json({ projects })
}

export async function POST(req: Request) {
  try {
    const { data } = await req.json()
    if (!Array.isArray(data)) {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 })
    }

    const filePath = path.join(process.cwd(), 'lib', 'portfolio-data.ts')

    const fileContent = `export type Category = 'Coding / Programming' | 'Graphic Design' | 'Video Editing' | 'Others'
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

export const projects: Project[] = ${JSON.stringify(data, null, 2)}
`

    fs.writeFileSync(filePath, fileContent)
    return NextResponse.json({ success: true })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
