/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://unnormal.online',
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
      'https://unnormal.online/sitemap.xml',
    ],
  },
  exclude: ['/api/*', '/_next/*', '/server-sitemap.xml'],
  changefreq: 'daily',
  priority: 0.7,
  sitemapSize: 5000,
  generateIndexSitemap: true,
  outDir: 'public',
}
