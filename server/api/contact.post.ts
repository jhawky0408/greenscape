import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'

const dataPath = join(process.cwd(), 'data', 'submissions.json')

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.name || !body.email || !body.message) {
    throw createError({
      statusCode: 400,
      message: 'Name, email, and message are required'
    })
  }

  try {
    const dir = dirname(dataPath)
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true })
    }

    let submissions = []
    if (existsSync(dataPath)) {
      submissions = JSON.parse(readFileSync(dataPath, 'utf-8'))
    }

    const newSubmission = {
      id: Date.now().toString(),
      name: body.name,
      email: body.email,
      phone: body.phone || '',
      service: body.service || '',
      message: body.message,
      createdAt: new Date().toISOString()
    }

    submissions.unshift(newSubmission)
    writeFileSync(dataPath, JSON.stringify(submissions, null, 2))

    return { success: true, message: 'Thank you for your message!' }
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: 'Failed to save submission'
    })
  }
})
