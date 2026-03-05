import fs from 'fs';
import path from 'path';

export default async function TouristSpotsPage({ params }) {
    const { country, city } = params;

    let spots = [];
    let countryName = '';
    let cityName = city.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const countryDb = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
            countryName = countryDb.country;

            const cKeys = Object.keys(countryDb.cities);
            const originalCity = cKeys.find(k => k.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '') === city.toLowerCase());

            if (originalCity) {
                cityName = originalCity;
                spots = countryDb.cities[originalCity].touristSpots || [];
            }
        }
    } catch (e) {
        console.error("Error reading db for tourist spots:", e);
    }

    if (spots.length === 0) {
        // Fallback
        spots = [
            `Historic Downtown ${cityName}`,
            `Central ${cityName} Viewpoint`,
            `${cityName} National Museum`,
            `Traditional Local Market of ${cityName}`
        ];
    }

    return (
        <>
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <a href={`/${country}/`}>{countryName}</a> <span>/</span> <a href={`/${country}/${city}/`}>{cityName}</a> <span>/</span> <span>Tourist Spots</span>
            </div>

            <section className="hero" style={{ minHeight: '40vh', padding: '40px 24px' }}>
                <div className="hero-content">
                    <h1 className="hero-title">{cityName} Tourist Spots</h1>
                    <p className="hero-subtitle">
                        Exclusive, private taxi tours to the most popular destinations around {cityName}.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container">
                    <h2 className="section-title">Popular Spots in {cityName}</h2>
                    <p className="section-subtitle">Experience {cityName} comfortably with our guided trips and luxury fleet.</p>

                    <div className="grid-cards">
                        {spots.map((spot, idx) => (
                            <div key={idx} className="card" style={{ cursor: 'default' }}>
                                <h3 className="card-title">{spot}</h3>
                                <p className="card-desc">Flexible hourly booking or full day trips available. Let our driver handle the traffic while you enjoy the scenery.</p>
                                <a className="btn-primary card-link" href="/contact/" style={{ display: 'inline-block', marginTop: '16px' }}>Book a Tour</a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
