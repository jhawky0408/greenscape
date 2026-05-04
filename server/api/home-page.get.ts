import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

const dataPath = join(process.cwd(), 'data', 'home-page.json')

const defaultContent = {
  heroTitle: 'Transform Your',
  heroTitleHighlight: 'Outdoor Space',
  heroSubtitle: 'Professional landscaping services that bring your vision to life. From design to installation, we create stunning outdoor environments.',
  heroImage: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80',
  heroCta: 'Get Started',
  heroCtaLink: '/contact',
  servicesSubtitle: 'What We Offer',
  servicesTitle: 'Our Services',
  servicesDescription: 'From initial design to ongoing maintenance, we provide comprehensive landscaping solutions.',
  aboutSubtitle: 'About Us',
  aboutTitle: 'Crafting Beautiful Landscapes Since 2008',
  aboutDescription: 'We are passionate about creating outdoor spaces that inspire and delight.',
  aboutImage: 'https://images.unsplash.com/photo-1557429287-b2e26467fc2b?w=800&q=80',
  gallerySubtitle: 'Our Work',
  galleryTitle: 'Featured Projects',
  galleryDescription: 'Browse our portfolio of completed landscaping projects.',
  testimonialsSubtitle: 'Testimonials',
  testimonialsTitle: 'What Our Clients Say',
  ctaTitle: 'Ready to Transform Your Outdoor Space?',
  ctaDescription: 'Get in touch with our team today for a free consultation and quote.',
  ctaButtonText: 'Get Your Free Quote',
  ctaButtonLink: '/contact'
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
