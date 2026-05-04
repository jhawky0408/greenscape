import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'

const dataPath = join(process.cwd(), 'data', 'services-page.json')

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  try {
    const dir = dirname(dataPath)
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true })
    }

    writeFileSync(dataPath, JSON.stringify(body, null, 2))
    return { success: true }
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: 'Failed to save services page'
    })
  }
})
