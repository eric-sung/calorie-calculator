/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://calorie-calculator-app-git-main-eric-sung.vercel.app',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api', '/_next', '/private', '/admin'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: ['/*'],
      },
    ],
    additionalSitemaps: [
      'https://calorie-calculator-app-git-main-eric-sung.vercel.app/sitemap.xml',
    ],
  },
  exclude: ['/api/*', '/_next/*', '/server-sitemap.xml'],
  changefreq: 'daily',
  priority: 0.7,
  sitemapSize: 5000,
  generateIndexSitemap: true,
  outDir: 'public',
}
