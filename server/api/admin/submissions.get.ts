import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

const dataPath = join(process.cwd(), 'data', 'submissions.json')

export default defineEventHandler(async () => {
  try {
    if (existsSync(dataPath)) {
      const data = readFileSync(dataPath, 'utf-8')
      return JSON.parse(data)
    }
    return []
  } catch (error) {
    return []
  }
})
