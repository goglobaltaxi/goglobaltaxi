import fs from 'fs';
import path from 'path';
import BookingWidget from './components/BookingWidget';

export default async function Home() {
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
            <section className="hero" style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
            }}>
                <div style={{
                    width: '100%',
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '40px'
                }}>
                    <div style={{ textAlign: 'center', color: '#fff' }}>
                        <h1 className="hero-title" style={{ fontSize: '48px', marginBottom: '16px' }}>Let's go places together</h1>
                        <p className="hero-subtitle" style={{ fontSize: '18px', maxWidth: '800px', margin: '0 auto' }}>
                            Discover seamless premium taxi transfers, airport rides, and border crossings anywhere in the world.
                        </p>
                    </div>

                    {/* Booking Widget Container */}
                    <BookingWidget />
                </div>
            </section>

            <section id="destinations" className="page-section">
                <div className="container">
                    <h2 className="section-title">Global Destinations</h2>
                    <p className="section-subtitle">Select your target country to view available cities, popular airports, border crossing services, and guided tourist spots.</p>

                    <div className="grid-cards">
                        {globalCountries.length > 0 ? (
                            globalCountries.map((countryObj) => (
                                <a key={countryObj.slug} href={`/${countryObj.slug}/`} className="card" style={{ textDecoration: 'none' }}>
                                    <h3 className="card-title">{countryObj.name}</h3>
                                    <p className="card-desc">Click to view all {countryObj.totalCities || 0} supported cities and transport services.</p>
                                    <div className="card-link">View Cities</div>
                                </a>
                            ))
                        ) : (
                            <p style={{ textAlign: 'center', width: '100%', fontSize: '1.2rem', color: '#666' }}>Loading global destinations database...</p>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}
