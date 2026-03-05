import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

export default async function CountryAirportsPage({ params }) {
    const { country } = params;

    let countryName = country.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    let allAirports = [];

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const countryDb = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
            countryName = countryDb.country;

            // Extract all unique airports across all cities in this country
            const airportSet = new Set();
            for (const cityCode in countryDb.cities) {
                const airports = countryDb.cities[cityCode].airports || [];
                airports.forEach(a => airportSet.add(a));
            }
            allAirports = Array.from(airportSet).sort();
        }
    } catch (e) {
        console.error("Error reading db for country airports:", e);
    }

    if (allAirports.length === 0) {
        allAirports = [
            `${countryName} National Airport`,
            `${countryName} Major Transit Hub`,
            `${countryName} Regional Airport`
        ];
    }

    return (
        <>
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <a href={`/${country}/`}>{countryName}</a> <span>/</span> <span>Airports</span>
            </div>

            <section className="hero" style={{ minHeight: '40vh', padding: '40px 24px' }}>
                <div className="hero-content">
                    <h1 className="hero-title">{countryName} Airport Transfers</h1>
                    <p className="hero-subtitle">
                        Reliable and on-time airport pick-up and drop-off services across every major city in {countryName}.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container">
                    <h2 className="section-title">All Supported Airports in {countryName}</h2>
                    <p className="section-subtitle">We actively track flights nationwide to ensure your driver is always there when you arrive.</p>
                    <div className="grid-cards">
                        {allAirports.map((airport, idx) => (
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
