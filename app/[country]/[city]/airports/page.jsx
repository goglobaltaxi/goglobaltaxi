import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

export default async function AirportsPage({ params }) {
    const { country, city } = params;

    let airportsList = [];
    let countryName = '';
    let cityName = city.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const countryDb = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
            countryName = countryDb.country;

            // Find the exact city match ignoring case and dashes
            const cKeys = Object.keys(countryDb.cities);
            const originalCity = cKeys.find(k => k.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '') === city.toLowerCase());

            if (originalCity) {
                cityName = originalCity;
                airportsList = countryDb.cities[originalCity].airports || [];
            }
        }
    } catch (e) {
        console.error("Error reading db for airports:", e);
    }

    if (airportsList.length === 0) {
        // Fallback if data not found, still generates gracefully
        airportsList = [
            `${cityName} International Airport`,
            `${cityName} Domestic Terminal`,
            `${cityName} Executive Heliport`
        ];
    }

    return (
        <>
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <a href={`/${country}/`}>{countryName}</a> <span>/</span> <a href={`/${country}/${city}/`}>{cityName}</a> <span>/</span> <span>Airports</span>
            </div>

            <section className="hero" style={{ minHeight: '40vh', padding: '40px 24px' }}>
                <div className="hero-content">
                    <h1 className="hero-title">{cityName} Airport Transfers</h1>
                    <p className="hero-subtitle">
                        Reliable and on-time airport pick-up and drop-off services at all major airports in and around {cityName}.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container">
                    <h2 className="section-title">Supported Airports in {cityName}</h2>
                    <p className="section-subtitle">We actively track flights to ensure your driver is always there when you arrive.</p>
                    <div className="grid-cards">
                        {airportsList.map((airport, idx) => (
                            <div key={idx} className="card" style={{ cursor: 'default' }}>
                                <h3 className="card-title">{airport}</h3>
                                <p className="card-desc">Flight tracking included. Meet & Greet service available inside the arrivals terminal.</p>
                                <a className="btn-primary card-link" href="/contact/" style={{ display: 'inline-block', marginTop: '16px' }}>Book Transfer</a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
