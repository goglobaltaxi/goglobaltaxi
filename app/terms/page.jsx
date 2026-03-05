import Link from 'next/link';

export const metadata = {
    title: 'Terms & Conditions | Global Ride',
};

export default function TermsPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '30vh', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div className="hero-content" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <h1 className="hero-title">Terms & Conditions</h1>
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: '#f9f9f9' }}>
                <div className="container" style={{ maxWidth: '800px', lineHeight: '1.8', color: '#555' }}>
                    <div style={{ background: '#fff', borderRadius: '8px', padding: '40px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: '40px' }}>

                        <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>1. General Binding</h2>
                        <p style={{ marginBottom: '30px' }}>By confirming a ride through our WhatsApp channels, email, or over the phone, the passenger enters into a binding agreement subjected to the following terms and guidelines regarding transport execution and responsibilities.</p>

                        <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>2. Pricing & Quotes</h2>
                        <p style={{ marginBottom: '30px' }}>Our primary booking mechanism operates via custom WhatsApp quotes. All quoted fares are legally binding inclusive of required standard tolls and taxes unless marked otherwise. Changes in original routing during transit may incur extra charges calculated locally by the driver.</p>

                        <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>3. Cancellations & Modifications</h2>
                        <p style={{ marginBottom: '30px' }}>Users hold the right to cancel their booked transfer without penalty up to 24 hours prior to the dispatch time. If the transfer is canceled within less than 24 hours, the full original fare may be subjected to billing depending on regional constraints.</p>

                        <h2 style={{ color: 'var(--primary-maroon)', marginBottom: '20px' }}>4. Passenger Wait Times</h2>
                        <p style={{ marginBottom: '30px' }}>Our drivers provide 60 minutes free wait time at airports calculated after touchdown, and up to 15 minutes of free delay at any private address. Additional delays will be charged as per the corresponding hourly rate of the dispatched vehicle.</p>
                    </div>
                </div>
            </section>
        </>
    );
}
