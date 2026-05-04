import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

const dataPath = join(process.cwd(), 'data', 'services-page.json')

const defaultContent = {
  heroTitle: 'Our Services',
  heroSubtitle: 'Comprehensive landscaping solutions for every outdoor space',
  heroImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&q=80',
  services: [
    {
      id: 'design',
      title: 'Landscape Design',
      description: 'Our expert designers create custom plans that transform your outdoor vision into reality.',
      features: ['3D design renderings', 'Plant selection guidance', 'Hardscape planning', 'Lighting design'],
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80'
    },
    {
      id: 'lawn',
      title: 'Lawn Care & Maintenance',
      description: 'Keep your lawn lush and healthy with our comprehensive maintenance programs.',
      features: ['Weekly mowing', 'Fertilization programs', 'Weed control', 'Aeration & overseeding'],
      image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&q=80'
    },
    {
      id: 'hardscape',
      title: 'Hardscaping',
      description: 'Add structure and functionality to your outdoor space with our hardscaping services.',
      features: ['Patios & decks', 'Stone walkways', 'Retaining walls', 'Outdoor kitchens'],
      image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80'
    },
    {
      id: 'irrigation',
      title: 'Irrigation Systems',
      description: 'Efficient irrigation is essential for a healthy landscape.',
      features: ['Smart controllers', 'Drip irrigation', 'System repairs', 'Winterization'],
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80'
    }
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
