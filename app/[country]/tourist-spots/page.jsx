import fs from 'fs';
import path from 'path';

export default async function CountryTouristSpotsPage({ params }) {
    const { country } = params;

    let countryName = country.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    let allSpots = [];

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const countryDb = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
            countryName = countryDb.country;

            // Extract all unique tourist spots
            const spotSet = new Set();
            for (const cityCode in countryDb.cities) {
                const spots = countryDb.cities[cityCode].touristSpots || [];
                spots.forEach(s => spotSet.add(s));
            }
            allSpots = Array.from(spotSet).sort();
        }
    } catch (e) {
        console.error("Error reading db for country tourist spots:", e);
    }

    if (allSpots.length === 0) {
        allSpots = [
            `Historic Downtown of ${countryName}`,
            `Central ${countryName} Viewpoint`,
            `${countryName} National Museum`,
            `Traditional Local Markets`
        ];
    }

    return (
        <>
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <a href={`/${country}/`}>{countryName}</a> <span>/</span> <span>Tourist Spots</span>
            </div>

            <section className="hero" style={{ minHeight: '40vh', padding: '40px 24px' }}>
                <div className="hero-content">
                    <h1 className="hero-title">{countryName} Tourist Spots</h1>
                    <p className="hero-subtitle">
                        Exclusive, private taxi tours to the most popular destinations everywhere in {countryName}.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container">
                    <h2 className="section-title">Popular Spots across {countryName}</h2>
                    <p className="section-subtitle">Experience {countryName} comfortably with our guided trips and luxury fleet.</p>

                    <div className="grid-cards">
                        {allSpots.map((spot, idx) => (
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
