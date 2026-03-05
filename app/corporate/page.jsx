import Link from 'next/link';
import BookingWidget from '../components/BookingWidget';

export const metadata = {
    title: 'Corporate Travel | Global Ride',
    description: 'B2B and Corporate transport solutions provided globally by GlobalRide.',
};

export default function CorporatePage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', backgroundPosition: 'center 40%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Corporate Travel Account</h1>
                    <p className="hero-subtitle">
                        Streamline your company's transportation overhead with fixed monthly invoicing, VIP service guarantees, and global scale.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '60px' }}>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Monthly Invoicing</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Say goodbye to collecting taxi receipts from your employees. We offer transparent monthly billing, full expense tracking, and custom expense codes per department.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Priority Booking</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Our corporate clients get VIP access to our fleet, bypassing peak demand queues with guaranteed vehicle availability worldwide.</p>
                        </div>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                            <h3 style={{ color: 'var(--primary-maroon)', fontSize: '24px', marginBottom: '16px' }}>Dedicated Account Manager</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Every B2B partner is assigned a dedicated travel consultant who helps orchestrate events, conferences, and mass transit requests.</p>
                        </div>
                    </div>
                </div>

                <div className="container" style={{ maxWidth: '1000px', textAlign: 'center' }}>
                    <h2 className="section-title">Ready to Open an Account?</h2>
                    <p className="section-subtitle" style={{ marginBottom: '40px' }}>Let us provide a custom quotation for your enterprise needs.</p>
                    <BookingWidget prefilledPickup="Corporate Event Location" />
                </div>
            </section>
        </>
    );
}
