import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { degrees } from '@/lib/education-data'

export async function GET() {
  return NextResponse.json({ degrees })
}

export async function POST(req: Request) {
  try {
    const { data } = await req.json()
    if (!Array.isArray(data)) {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 })
    }

    const filePath = path.join(process.cwd(), 'lib', 'education-data.ts')

    const fileContent = `export type Degree = {
  icon: 'GraduationCap' | 'Languages'
  field: string
  institution: string
  focus: string
  description: string
  logo?: string
}

export const degrees: Degree[] = ${JSON.stringify(data, null, 2)}
`

    fs.writeFileSync(filePath, fileContent)
    return NextResponse.json({ success: true })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
