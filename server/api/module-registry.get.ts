import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

export default defineEventHandler(async () => {
  const dataPath = join(process.cwd(), 'data', 'module-registry.json')

  if (!existsSync(dataPath)) {
    return {
      modules: {}
    }
  }

  try {
    const data = readFileSync(dataPath, 'utf-8')
    return JSON.parse(data)
  } catch {
    return {
      modules: {}
    }
  }
})
