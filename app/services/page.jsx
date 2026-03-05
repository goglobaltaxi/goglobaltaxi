import Link from 'next/link';

export const metadata = {
    title: 'Our Services | Global Ride',
    description: 'Explore our premium global transportation services including airport transfers, tourist spot visits, and cross-border rides.',
};

export default function ServicesPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', backgroundPosition: 'center 40%' }}>
                <div className="hero-content">
                    <h1 className="hero-title">Our Premium Services</h1>
                    <p className="hero-subtitle">
                        Discover a world of seamless travel possibilities crafted uniquely for your comfort and scale.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ maxWidth: '1000px' }}>

                    <div id="airport" style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '60px', paddingBottom: '40px', borderBottom: '1px solid #e5e5e5' }}>
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0' }}>Airport Transfers</h2>
                        <p style={{ color: '#555', fontSize: '18px', lineHeight: '1.8' }}>
                            Skip the taxi lines and start your journey right. Our airport transfer service ensures a driver is waiting for you in the arrivals hall with a personalized sign. We actively track your flight to adjust to any delays seamlessly, giving you total peace of mind.
                        </p>
                        <ul style={{ paddingLeft: '20px', color: '#555', fontSize: '16px', lineHeight: '2' }}>
                            <li>Complimentary 60 minutes of waiting time after landing</li>
                            <li>Real-time flight tracking</li>
                            <li>Meet & Greet included</li>
                            <li>Fixed pricing without hidden fees</li>
                        </ul>
                    </div>

                    <div id="border" style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '60px', paddingBottom: '40px', borderBottom: '1px solid #e5e5e5' }}>
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0' }}>Cross-Border Transportation</h2>
                        <p style={{ color: '#555', fontSize: '18px', lineHeight: '1.8' }}>
                            Traverse geographical boundaries without the usual stress. Our expert drivers are highly knowledgeable about regional checkpoint rules, fast-tracking documentation checks wherever possible.
                        </p>
                        <ul style={{ paddingLeft: '20px', color: '#555', fontSize: '16px', lineHeight: '2' }}>
                            <li>Pre-filled clearance paperwork support</li>
                            <li>VIP lane access in selected territories</li>
                            <li>Spacious, comfortable long-haul vehicles</li>
                            <li>Bilingual drivers on specific routes</li>
                        </ul>
                    </div>

                    <div id="tourist" style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0' }}>Tourist Spots & Hourly Tours</h2>
                        <p style={{ color: '#555', fontSize: '18px', lineHeight: '1.8' }}>
                            Explore new cities on your own terms. Instead of booking single trips, you can hire one of our professional chauffeurs by the hour to take you to all the monuments, shopping districts, and dining spots on your itinerary.
                        </p>
                        <ul style={{ paddingLeft: '20px', color: '#555', fontSize: '16px', lineHeight: '2' }}>
                            <li>Flexibility to change your route dynamically</li>
                            <li>Local insights from native drivers</li>
                            <li>No parking or navigation stress</li>
                            <li>Perfect for half-day or full-day sightseeing</li>
                        </ul>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '60px' }}>
                        <Link href="/" className="btn-primary">
                            Search for Local Providers Now
                        </Link>
                    </div>

                </div>
            </section>
        </>
    );
}
