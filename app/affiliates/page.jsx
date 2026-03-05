import Link from 'next/link';
import BookingWidget from '../components/BookingWidget';

export const metadata = {
    title: 'Travel Agents & Affiliates | Global Ride',
    description: 'Partner with GlobalRide for B2B commissions on international transfers.',
};

export default function AffiliatesPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Travel Agents & Affiliates</h1>
                    <p className="hero-subtitle">
                        Integrate GlobalRide's world-class transportation network. Offer your clients seamless airport transfers and tour packages while receiving attractive B2B commissions.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '60px' }}>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Generous Commissions</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Earn competitive flat rates or percentage commissions on every completed transfer booked through your dedicated corporate portal.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Dedicated Booking Agents</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Skip algorithmic black boxes. Discuss complex itineraries, group travel, and multi-day tours with our human B2B specialists via exclusive channels.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>White-Label Ready</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Keep your brand front and center. Our drivers can greet your VIP clients with tablet signboards featuring your agency's logo.</p>
                        </div>
                    </div>
                </div>

                <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
                    <h2 className="section-title">Open an Affiliate Account</h2>
                    <p className="section-subtitle" style={{ marginBottom: '40px' }}>
                        Ready to level up your guests' arrival experiences? Fill out our quick onboarding request over WhatsApp and a B2B manager will set up your corporate account today.
                    </p>
                    <a href="https://wa.me/923080628195?text=Hello%20GlobalRide,%20I%20am%20a%20travel%20agent/affiliate%20looking%20to%20open%20an%20account." target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '16px 32px', fontSize: '18px', fontWeight: 'bold' }}>
                        Partner With Us
                    </a>
                </div>
            </section>
        </>
    );
}
