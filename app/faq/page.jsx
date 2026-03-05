import Link from 'next/link';
import BookingWidget from '../components/BookingWidget';

export const metadata = {
    title: 'Help & FAQs | Global Ride',
    description: 'Frequently Asked Questions about our global transport services.',
};

export default function FaqPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', backgroundPosition: 'center 40%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Help & FAQs</h1>
                    <p className="hero-subtitle">
                        Find answers to the most common questions regarding our global transfers, cancellation policies, and booking platform.
                    </p>
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: '#f9f9f9' }}>
                <div className="container" style={{ maxWidth: '800px' }}>

                    <div style={{ background: '#fff', borderRadius: '8px', padding: '40px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '40px' }}>

                        <div style={{ marginBottom: '30px', borderBottom: '1px solid #e5e5e5', paddingBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', color: 'var(--primary-maroon)', marginBottom: '10px' }}>How do I receive a custom quote?</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Instead of generating fixed algorithmic prices, we review every booking manually. Head to any page and use our Booking Widget. When you enter your pickup, dropoff, date, and passenger count, it opens a pre-filled WhatsApp chat where our agents will quote you instantly.</p>
                        </div>

                        <div style={{ marginBottom: '30px', borderBottom: '1px solid #e5e5e5', paddingBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', color: 'var(--primary-maroon)', marginBottom: '10px' }}>What happens if my flight is delayed?</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>All airport transfers include automatic flight tracking. We monitor your flight's real-time trajectory. If you are delayed, the driver's wait time is automatically adjusted at no extra cost to you.</p>
                        </div>

                        <div style={{ marginBottom: '30px', borderBottom: '1px solid #e5e5e5', paddingBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', color: 'var(--primary-maroon)', marginBottom: '10px' }}>How long will the driver wait?</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>For airport pickups, there is a complementary 60 minutes of waiting time calculated from the moment your plane lands. For standard inner-city pickups, you have 15 minutes of free waiting time.</p>
                        </div>

                        <div style={{ marginBottom: '30px', paddingBottom: '20px' }}>
                            <h3 style={{ fontSize: '20px', color: 'var(--primary-maroon)', marginBottom: '10px' }}>Can I cancel my transfer?</h3>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Yes. You can cancel your transfer completely free of charge up to 24 hours before the scheduled pickup time. To cancel or modify, please refer to the booking confirmation sent to your WhatsApp or email.</p>
                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}
