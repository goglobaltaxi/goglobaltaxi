import fs from 'fs';
import path from 'path';

export default async function CountryBordersPage({ params }) {
    const { country } = params;

    let countryName = country.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    let allBorders = [];

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const countryDb = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
            countryName = countryDb.country;

            // Extract all unique borders
            const borderSet = new Set();
            for (const cityCode in countryDb.cities) {
                const borders = countryDb.cities[cityCode].borders || [];
                borders.forEach(b => borderSet.add(b));
            }
            allBorders = Array.from(borderSet).sort();
        }
    } catch (e) {
        console.error("Error reading db for country borders:", e);
    }

    if (allBorders.length === 0) {
        allBorders = [
            `Main Outbound Checkpoint of ${countryName}`,
            `${countryName} Fast-Track VIP Auto Border`,
            `Commercial Transit & Travel Lane`
        ];
    }

    return (
        <>
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <a href={`/${country}/`}>{countryName}</a> <span>/</span> <span>Border Crossings</span>
            </div>

            <section className="hero" style={{ minHeight: '40vh', padding: '40px 24px' }}>
                <div className="hero-content">
                    <h1 className="hero-title">{countryName} Cross-Border Routes</h1>
                    <p className="hero-subtitle">
                        Expert drivers to safely take you across international borders safely and securely anywhere in {countryName}.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h2 className="section-title">Seamless International Travel in {countryName}</h2>
                    <p className="section-subtitle">
                        Our experienced team ensures that all cross-border documentation flows smoothly. We offer VIP lane access where available and comfortable rides throughout your journey from any city.
                    </p>

                    <div className="grid-cards" style={{ gridTemplateColumns: '1fr', marginBottom: '40px' }}>
                        {allBorders.map((border, idx) => (
                            <div key={idx} className="card" style={{ cursor: 'default', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 className="card-title" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{border}</h3>
                                    <p className="card-desc" style={{ margin: 0 }}>Safe transit with expert documentation assistance.</p>
                                </div>
                                <a className="btn-primary" href="/contact/" style={{ display: 'inline-block', flexShrink: 0 }}>Book Transport</a>
                            </div>
                        ))}
                    </div>

                    <div style={{ background: 'var(--card-bg)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                        <h3 style={{ marginBottom: '16px', color: 'var(--text-main)', fontSize: '1.4rem' }}>Key Benefits of our Border Transport</h3>
                        <ul style={{ lineHeight: '2', color: 'var(--text-muted)' }}>
                            <li>Experienced drivers familiar with {countryName}'s border checkpoints</li>
                            <li>Spacious vehicles designed for extra luggage and long journeys</li>
                            <li>24/7 dedicated customer support during your entire transit</li>
                            <li>Full coordination with local authorities when required</li>
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}
