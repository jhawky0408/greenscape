import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

export default defineEventHandler(async () => {
  const submissionsPath = join(process.cwd(), 'data', 'submissions.json')

  let submissions = 0
  if (existsSync(submissionsPath)) {
    try {
      const data = JSON.parse(readFileSync(submissionsPath, 'utf-8'))
      submissions = data.length
    } catch (error) {
      // ignore
    }
  }

  return {
    submissions,
    pageViews: 0
  }
})
