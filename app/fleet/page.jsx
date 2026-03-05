import Link from 'next/link';

export const metadata = {
    title: 'Our Fleet | Global Ride',
    description: 'Explore the variety of premium vehicles available in the GlobalRide fleet, from standard sedans to luxury coaches.',
};

export default function FleetPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', backgroundPosition: 'center 40%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Our Modern Fleet</h1>
                    <p className="hero-subtitle">
                        Every vehicle is vetted for pristine quality, extreme comfort, and impeccable cleanliness.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ maxWidth: '1200px' }}>

                    <div className="grid-cards" style={{ gap: '40px', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>

                        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                            <div style={{ height: '220px', backgroundColor: '#e5e5e5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: '#aaa', fontSize: '18px' }}>Standard Sedan</span>
                            </div>
                            <div style={{ padding: '30px' }}>
                                <h3 className="card-title">Economic Sedan (Standard)</h3>
                                <p className="card-desc">Perfect for everyday travel and short airport transfers. Accommodates up to 3 passengers.</p>
                                <ul style={{ fontSize: '14px', color: '#666', marginBottom: '20px', paddingLeft: '20px' }}>
                                    <li>3 Passengers</li>
                                    <li>2 Medium Bags</li>
                                    <li>Air Conditioning</li>
                                </ul>
                                <div className="card-link">View Pricing</div>
                            </div>
                        </div>

                        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                            <div style={{ height: '220px', backgroundColor: 'var(--primary-maroon)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: 'var(--accent-gold)', fontSize: '18px' }}>Executive Sedan</span>
                            </div>
                            <div style={{ padding: '30px' }}>
                                <h3 className="card-title">Executive / Business</h3>
                                <p className="card-desc">Premium vehicles (e.g., E-Class, 5 Series) offering enhanced comfort for business travelers.</p>
                                <ul style={{ fontSize: '14px', color: '#666', marginBottom: '20px', paddingLeft: '20px' }}>
                                    <li>3 Passengers</li>
                                    <li>2 Large Bags</li>
                                    <li>Premium Leather Interior</li>
                                </ul>
                                <div className="card-link">View Pricing</div>
                            </div>
                        </div>

                        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                            <div style={{ height: '220px', backgroundColor: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: '#fff', fontSize: '18px' }}>Minivan / SUV</span>
                            </div>
                            <div style={{ padding: '30px' }}>
                                <h3 className="card-title">People Carriers (Minivan/SUV)</h3>
                                <p className="card-desc">Ideal for families or excessive baggage. SUVs and 7-Seat minivans offer vast internal space.</p>
                                <ul style={{ fontSize: '14px', color: '#666', marginBottom: '20px', paddingLeft: '20px' }}>
                                    <li>Up to 7 Passengers</li>
                                    <li>5-7 Bags</li>
                                    <li>Spacious Legroom</li>
                                </ul>
                                <div className="card-link">View Pricing</div>
                            </div>
                        </div>

                        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                            <div style={{ height: '220px', backgroundColor: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #ddd' }}>
                                <span style={{ color: '#555', fontSize: '18px' }}>Minibus</span>
                            </div>
                            <div style={{ padding: '30px' }}>
                                <h3 className="card-title">Minibus / Van</h3>
                                <p className="card-desc">Designed for medium-sized groups, sports teams, or extensive multi-city tours.</p>
                                <ul style={{ fontSize: '14px', color: '#666', marginBottom: '20px', paddingLeft: '20px' }}>
                                    <li>Up to 16 Passengers</li>
                                    <li>16 Medium Bags</li>
                                    <li>Air-Conditioned Cabin</li>
                                </ul>
                                <div className="card-link">View Pricing</div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
