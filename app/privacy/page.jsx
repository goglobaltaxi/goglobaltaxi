import Link from 'next/link';

export const metadata = {
    title: 'Privacy Policy | Global Ride',
};

export default function PrivacyPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '30vh', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Privacy Policy</h1>
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: '#fff' }}>
                <div className="container" style={{ maxWidth: '800px', lineHeight: '1.8', color: '#555' }}>
                    <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>1. Introduction</h2>
                    <p style={{ marginBottom: '30px' }}>Your privacy is important to us. This Privacy Policy explains our practices regarding the collection, use, disclosure, and protection of information that is collected through our service, as well as your choices regarding the collection and use of information.</p>

                    <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>2. Information Collection</h2>
                    <p style={{ marginBottom: '30px' }}>We collect personal information such as your name, mobile number (including WhatsApp connections), email address, pickup and dropoff locations, and payment details when you request a service or interact with our booking widget.</p>

                    <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>3. How we use your data</h2>
                    <p style={{ marginBottom: '30px' }}>Your personal data is strictly used to fulfill your transport service, process payments, verify identities on pickup, communicate quotes via WhatsApp, and handle customer dispute resolutions. We do not sell your personal data to external marketing companies.</p>

                    <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>4. Data Security</h2>
                    <p style={{ marginBottom: '30px' }}>We take organizational, technical, and administrative measures aimed at preventing unauthorized access or accidental loss to the personal data we store.</p>
                </div>
            </section>
        </>
    );
}
