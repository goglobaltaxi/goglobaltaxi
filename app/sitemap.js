import fs from 'fs';
import path from 'path';

export default async function sitemap() {
    const baseUrl = 'https://goglobalride.com';

    const routes = [
        '',
        '/about',
        '/contact',
        '/services',
        '/faq',
        '/fleet',
        '/corporate',
        '/privacy',
        '/terms',
        '/destinations',
        '/partners',
        '/affiliates',
        '/routes/kuwait-to-dammam-taxi'
    ].map((route) => ({
        url: `${baseUrl}${route}/`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
    }));

    // Add Countries & Cities
    let countryRoutes = [];
    let cityRoutes = [];

    try {
        const masterDbPath = path.join(process.cwd(), 'app/data/world/master.json');
        const fileContent = fs.readFileSync(masterDbPath, 'utf-8');
        const globalCountries = JSON.parse(fileContent);

        countryRoutes = globalCountries.map((c) => ({
            url: `${baseUrl}/${c.slug}/`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        }));

        // Loop through some countries to add cities (capped for performance in this single file, true scale needs Next.js generateSitemaps)
        for (const country of globalCountries) {
            const countryDbPath = path.join(process.cwd(), `app/data/world/${country.slug}.json`);
            if (fs.existsSync(countryDbPath)) {
                const countryData = JSON.parse(fs.readFileSync(countryDbPath, 'utf-8'));
                // Limit to top cities per country to avoid 50K sitemap limits during standard build
                const topCities = Object.keys(countryData.cities).slice(0, 100);

                topCities.forEach((city) => {
                    const citySlug = city.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
                    const cityBaseUrl = `${baseUrl}/${country.slug}/${citySlug}/`;

                    cityRoutes.push({
                        url: cityBaseUrl,
                        lastModified: new Date(),
                        changeFrequency: 'monthly',
                        priority: 0.8,
                    });

                    // Add deep service links
                    cityRoutes.push({ url: `${cityBaseUrl}airports/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 });
                    cityRoutes.push({ url: `${cityBaseUrl}tourist-spots/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 });
                    cityRoutes.push({ url: `${cityBaseUrl}borders/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 });
                    cityRoutes.push({ url: `${cityBaseUrl}airport-to-hotel/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 });
                });
            }
        }
    } catch (e) {
        console.error("Sitemap error reading databases:", e);
    }

    return [...routes, ...countryRoutes, ...cityRoutes];
}
