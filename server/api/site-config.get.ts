import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

export default defineEventHandler(async () => {
  const dataPath = join(process.cwd(), 'data', 'site-config.json')

  if (!existsSync(dataPath)) {
    return {
      pages: {}
    }
  }

  try {
    const data = readFileSync(dataPath, 'utf-8')
    return JSON.parse(data)
  } catch {
    return {
      pages: {}
    }
  }
})
