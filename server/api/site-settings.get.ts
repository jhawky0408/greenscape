import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

const dataPath = join(process.cwd(), 'data', 'site-settings.json')

const defaultSettings = {
  siteName: 'GreenScape',
  siteTagline: 'Professional Landscaping Services',
  siteDescription: 'Transform your outdoor space with expert landscaping, lawn care, and garden design services.',
  contactEmail: 'info@greenscape.com',
  contactPhone: '(555) 123-4567',
  address: '123 Garden Way, Portland, OR 97201',
  businessHours: 'Mon-Fri: 7am-6pm, Sat: 8am-4pm',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
  }
}

export default defineEventHandler(async () => {
  try {
    if (existsSync(dataPath)) {
      const data = readFileSync(dataPath, 'utf-8')
      return JSON.parse(data)
    }
    return defaultSettings
  } catch (error) {
    return defaultSettings
  }
})
