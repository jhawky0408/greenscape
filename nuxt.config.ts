export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image'],

  devServer: {
    host: 'localhost',
    port: 3002
  },

  image: {
    quality: 80,
    format: ['webp', 'jpg'],
  },

  css: ['~/assets/css/main.css'],

  components: [
    { path: '~/components' },
    { path: '~/components/home', prefix: 'Home' },
    { path: '~/components/admin', prefix: 'Admin' },
    { path: '~/components/super-admin', prefix: 'SuperAdmin' },
    { path: '~/components/layout', prefix: 'Layout' }
  ],

  app: {
    head: {
      title: 'GreenScape Landscaping',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Professional landscaping services - Transform your outdoor space' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap' }
      ]
    }
  },

  runtimeConfig: {
    strapiToken: process.env.STRAPI_TOKEN || '',
    adminUsername: process.env.ADMIN_USERNAME || 'admin',
    adminPassword: process.env.ADMIN_PASSWORD || 'admin123',
    superAdminUsername: process.env.SUPER_ADMIN_USERNAME || 'superadmin',
    superAdminPassword: process.env.SUPER_ADMIN_PASSWORD || 'super123',
    sessionSecret: process.env.SESSION_SECRET || 'super-secret-key-change-in-production',
    public: {
      strapiUrl: process.env.STRAPI_URL || 'http://localhost:1337',
      appUrl: process.env.APP_URL || 'http://localhost:3002'
    }
  },

  compatibilityDate: '2024-11-25'
})
