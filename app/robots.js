export default function robots() {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/'],
            },
            {
                userAgent: ['GPTBot', 'PerplexityBot', 'Google-Extended', 'ClaudeBot', 'OAI-SearchBot'],
                allow: '/',
            }
        ],
        sitemap: 'https://goglobalride.com/sitemap.xml',
    }
}
