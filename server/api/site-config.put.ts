import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const dataPath = join(process.cwd(), 'data', 'site-config.json')

  // Ensure data directory exists
  const dir = dirname(dataPath)
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }

  try {
    writeFileSync(dataPath, JSON.stringify(body, null, 2))
    return { success: true }
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: 'Failed to save site configuration'
    })
  }
})
