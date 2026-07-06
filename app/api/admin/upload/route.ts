import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const files = formData.getAll('files') as File[]

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files uploaded' }, { status: 400 })
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads')
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }

    const urls: string[] = []

    for (const file of files) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)

      // Ensure unique filename to prevent collisions
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
      const originalExtension = path.extname(file.name)
      const filename = `${uniqueSuffix}${originalExtension || '.png'}`
      const filePath = path.join(uploadDir, filename)

      fs.writeFileSync(filePath, buffer)
      urls.push(`/uploads/${filename}`)
    }

    return NextResponse.json({ urls })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('Upload error:', errorMessage)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
