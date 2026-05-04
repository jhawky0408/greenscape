import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

const dataPath = join(process.cwd(), 'data', 'submissions.json')

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'Submission ID is required'
    })
  }

  try {
    if (!existsSync(dataPath)) {
      throw createError({
        statusCode: 404,
        message: 'Submission not found'
      })
    }

    const submissions = JSON.parse(readFileSync(dataPath, 'utf-8'))
    const filteredSubmissions = submissions.filter((s: any) => s.id !== id)

    if (submissions.length === filteredSubmissions.length) {
      throw createError({
        statusCode: 404,
        message: 'Submission not found'
      })
    }

    writeFileSync(dataPath, JSON.stringify(filteredSubmissions, null, 2))

    return { success: true }
  } catch (error: any) {
    if (error.statusCode) throw error
    throw createError({
      statusCode: 500,
      message: 'Failed to delete submission'
    })
  }
})
