import Link from 'next/link';
import BookingWidget from '../components/BookingWidget';

export const metadata = {
    title: 'Become a Partner | Global Ride',
    description: 'Join our global network of premium drivers and transportation fleets.',
};

export default function PartnersPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Drive With Global Ride</h1>
                    <p className="hero-subtitle">
                        Partner with the world's fastest-growing premium transfer network. Increase your fleet's earnings with high-value corporate and tourist bookings.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '60px' }}>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Zero Commission Traps</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>We negotiate fair, fixed rates with our driver partners. You know exactly what you will earn before accepting a dispatch.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Premium Clientele</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Service VIPs, executives, and international tourists who value professionalism and high-quality vehicles.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Volume & Stability</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Fill in your empty legs. Add steady airport transfer volume to your existing schedule without marketing costs.</p>
                        </div>
                    </div>
                </div>

                <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
                    <h2 className="section-title">How to Apply</h2>
                    <p className="section-subtitle" style={{ marginBottom: '40px' }}>
                        We are currently onboarding strictly through our WhatsApp Partner Channel.
                        Send us your fleet details, operating city, and vehicle photos to get started.
                    </p>
                    <a href="https://wa.me/923080628195?text=Hello%20GlobalRide%20Team!%20I%20would%20like%20to%20apply%20as%20a%20partner%20driver/company." target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '16px 32px', fontSize: '18px', fontWeight: 'bold' }}>
                        Apply via WhatsApp
                    </a>
                </div>
            </section>
        </>
    );
}
