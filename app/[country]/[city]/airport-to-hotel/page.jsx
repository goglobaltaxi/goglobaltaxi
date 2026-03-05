import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';

export default async function AirportToHotelPage({ params }) {
    const { country, city } = params;

    let countryDb = null;
    let cityData = null;

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const fileContent = fs.readFileSync(dbPath, 'utf-8');
            countryDb = JSON.parse(fileContent);

            const cityKey = Object.keys(countryDb.cities).find(k => k.toLowerCase().replace(/ /g, '-') === city.toLowerCase());
            if (cityKey) {
                cityData = countryDb.cities[cityKey];
                cityData.name = cityKey;
            }
        }
    } catch (e) {
        console.error("Error reading country db for airport-to-hotel:", e);
    }

    if (!countryDb || !cityData) {
        return notFound();
    }

    const countryName = countryDb.country;
    const cityName = cityData.name;

    return (
        <>
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <a href={`/${country}/`}>{countryName}</a> <span>/</span> <a href={`/${country}/${city}/`}>{cityName}</a> <span>/</span> <span>Airport to Hotel</span>
            </div>

            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', color: '#fff', maxWidth: '800px' }}>
                    <h1 className="hero-title">{cityName} Airport to Hotel Transfers</h1>
                    <p className="hero-subtitle">
                        Skip the taxi queue. Book a private, seamless transfer directly from the airport to your hotel or accommodation in {cityName}, {countryName}.
                    </p>
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: '#f9f9f9', padding: '60px 24px' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <h2 className="section-title">Seamless Arrivals in {cityName}</h2>
                    <p className="section-subtitle" style={{ marginBottom: '40px' }}>
                        Our local chauffeurs provide a premier "Meet & Greet" service at {cityData.airports?.[0] || 'the local airport'}, assisting you with luggage and bypassing the stress of public transportation right to the doors of your hotel.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>1. Meet & Greet Included</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Your locally licensed driver will await you in the arrivals hall with a customized name sign. Even if your flight is delayed, they track it in real time.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>2. Fixed Quote, No Surprises</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Say goodbye to traditional meters and surge pricing. You get a transparent, fixed price directly to your {cityName} hotel.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>3. Ride in Comfort</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Travel comfortably in our rigorously cleaned and air-conditioned sedans, SUVs, or minivans for larger group tours.</p>
                        </div>
                    </div>
                </div>

                <div className="container" style={{ maxWidth: '800px', textAlign: 'center', marginTop: '60px' }}>
                    <h2 className="section-title">Book your Transfer</h2>
                    <p className="section-subtitle" style={{ marginBottom: '40px' }}>
                        Chat with our dispatch team to lock in your guaranteed fixed-price transfer today.
                    </p>
                    <a className="btn-primary" href="/contact/" style={{ padding: '16px 32px', fontSize: '18px', display: 'inline-block' }}>Request Custom Quote</a>
                </div>
            </section>
        </>
    );
}
