import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

const dataPath = join(process.cwd(), 'data', 'about-page.json')

const defaultContent = {
  heroTitle: 'About GreenScape',
  heroSubtitle: 'Our Story, Our Passion, Our Commitment',
  heroImage: 'https://images.unsplash.com/photo-1557429287-b2e26467fc2b?w=1920&q=80',
  storyTitle: 'Our Story',
  storyContent: 'Founded in 2008, GreenScape began with a simple mission: to create beautiful, sustainable outdoor spaces that enhance the lives of our clients.',
  storyContent2: 'We believe that a well-designed landscape is more than just plants and hardscape—it\'s an extension of your home.',
  teamImage: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
  missionTitle: 'Our Mission',
  missionContent: 'To transform outdoor spaces into beautiful, functional environments that bring joy to our clients and enhance property values.',
  values: [
    { title: 'Quality Craftsmanship', description: 'We take pride in every detail.' },
    { title: 'Customer Focus', description: 'Your vision drives our work.' },
    { title: 'Environmental Responsibility', description: 'Sustainable practices for a better world.' },
    { title: 'Integrity', description: 'Honest pricing and reliable service.' }
  ],
  stats: [
    { number: '15+', label: 'Years Experience' },
    { number: '500+', label: 'Projects Completed' },
    { number: '50+', label: 'Team Members' },
    { number: '98%', label: 'Client Satisfaction' }
  ]
}

export default defineEventHandler(async () => {
  try {
    if (existsSync(dataPath)) {
      const data = readFileSync(dataPath, 'utf-8')
      return { ...defaultContent, ...JSON.parse(data) }
    }
    return defaultContent
  } catch (error) {
    return defaultContent
  }
})
