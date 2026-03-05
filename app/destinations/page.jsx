import fs from 'fs';
import path from 'path';
import Link from 'next/link';

export const metadata = {
    title: 'Global Destinations | Global Ride',
};

export default function DestinationsPage() {
    let globalCountries = [];
    try {
        const masterDbPath = path.join(process.cwd(), 'app/data/world/master.json');
        const fileContent = fs.readFileSync(masterDbPath, 'utf-8');
        globalCountries = JSON.parse(fileContent);
    } catch (e) {
        console.error("Error fetching global countries from db:", e);
    }

    return (
        <>
            <section className="hero" style={{ minHeight: '40vh', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Our Global Destinations</h1>
                    <p className="hero-subtitle">
                        Explore our comprehensive network of coverage across the world.
                    </p>
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: '#f9f9f9', padding: '60px 24px' }}>
                <div className="container" style={{ maxWidth: '1200px' }}>
                    <div className="grid-cards">
                        {globalCountries.length > 0 ? (
                            globalCountries.map((countryObj) => (
                                <Link key={countryObj.slug} href={`/${countryObj.slug}/`} className="card" style={{ textDecoration: 'none' }}>
                                    <h3 className="card-title">{countryObj.name}</h3>
                                    <p className="card-desc">Click to view all {countryObj.totalCities || 0} supported cities and transport services.</p>
                                    <div className="card-link">View Cities</div>
                                </Link>
                            ))
                        ) : (
                            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#555' }}>Loading destinations...</p>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
