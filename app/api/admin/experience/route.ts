import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { roles } from '@/lib/experience-data'

export async function GET() {
  return NextResponse.json({ roles })
}

export async function POST(req: Request) {
  try {
    const { data } = await req.json()
    if (!Array.isArray(data)) {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 })
    }

    const filePath = path.join(process.cwd(), 'lib', 'experience-data.ts')

    const fileContent = `export type Badge = 'Full-time' | 'Part-time' | 'Freelance' | 'Volunteering'

export const badgeStyles: Record<Badge, string> = {
  'Full-time': 'bg-foreground text-background',
  'Part-time': 'bg-secondary text-secondary-foreground border border-border',
  Freelance: 'border border-border text-foreground',
  Volunteering: 'bg-muted text-foreground',
}

export type Role = {
  badge: Badge
  title: string
  org: string
  date: string
  points: string[]
  logo?: string
}

export const roles: Role[] = ${JSON.stringify(data, null, 2)}
`

    fs.writeFileSync(filePath, fileContent)
    return NextResponse.json({ success: true })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
