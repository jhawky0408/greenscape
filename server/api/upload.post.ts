import { randomUUID } from 'crypto'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export default defineEventHandler(async (event) => {
  try {
    const formData = await readMultipartFormData(event)

    if (!formData || formData.length === 0) {
      throw createError({
        statusCode: 400,
        message: 'No file uploaded'
      })
    }

    const file = formData.find(f => f.name === 'file')

    if (!file || !file.data) {
      throw createError({
        statusCode: 400,
        message: 'No file found in upload'
      })
    }

    // Validate file type
    const mimeType = file.type || ''
    if (!mimeType.startsWith('image/')) {
      throw createError({
        statusCode: 400,
        message: 'Only image files are allowed'
      })
    }

    // Validate file size (15MB max)
    if (file.data.length > 15 * 1024 * 1024) {
      throw createError({
        statusCode: 400,
        message: 'File size must be less than 15MB'
      })
    }

    // Get file extension from mime type or filename
    const ext = getExtension(mimeType, file.filename || '')

    // Generate unique filename
    const filename = `${randomUUID()}${ext}`

    // Create uploads directory if it doesn't exist
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadsDir, { recursive: true })

    // Save file
    const filepath = join(uploadsDir, filename)
    await writeFile(filepath, file.data)

    // Return the public URL
    return {
      url: `/uploads/${filename}`,
      filename
    }
  } catch (error: any) {
    if (error.statusCode) {
      throw error
    }

    console.error('Upload error:', error)
    throw createError({
      statusCode: 500,
      message: 'Failed to upload file'
    })
  }
})

function getExtension(mimeType: string, filename: string): string {
  // Try to get from mime type first
  const mimeExtensions: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/gif': '.gif',
    'image/webp': '.webp',
    'image/svg+xml': '.svg'
  }

  if (mimeExtensions[mimeType]) {
    return mimeExtensions[mimeType]
  }

  // Fall back to filename extension
  const match = filename.match(/\.[^.]+$/)
  if (match) {
    return match[0].toLowerCase()
  }

  // Default to .jpg
  return '.jpg'
}
