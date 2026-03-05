export const metadata = {
    title: 'Contact Us | Global Ride',
    description: 'Get in touch with GlobalRide 24/7 customer support for global taxi and transfer services.',
};

export default function ContactPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', backgroundPosition: 'center 40%' }}>
                <div className="hero-content">
                    <h1 className="hero-title">Get in Touch</h1>
                    <p className="hero-subtitle">
                        Our dedicated support team is available 24/7 to assist you anywhere in the world.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>

                    {/* Contact Details */}
                    <div style={{ flex: '1 1 300px' }}>
                        <h2 className="section-title" style={{ textAlign: 'left' }}>Contact Information</h2>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '24px' }}>
                            <li style={{ marginBottom: '24px' }}>
                                <strong style={{ display: 'block', fontSize: '18px', color: 'var(--primary-maroon)', marginBottom: '8px' }}>Global Headquarters</strong>
                                <p style={{ color: '#555', lineHeight: '1.6' }}>1200 Avenue of the Americas<br />New York, NY 10036<br />United States</p>
                            </li>
                            <li style={{ marginBottom: '24px' }}>
                                <strong style={{ display: 'block', fontSize: '18px', color: 'var(--primary-maroon)', marginBottom: '8px' }}>24/7 Support Desk</strong>
                                <p style={{ color: '#555', lineHeight: '1.6' }}>support@globalride.app<br />+1 (800) 123-4567</p>
                            </li>
                            <li style={{ marginBottom: '24px' }}>
                                <strong style={{ display: 'block', fontSize: '18px', color: 'var(--primary-maroon)', marginBottom: '8px' }}>Corporate Enquiries</strong>
                                <p style={{ color: '#555', lineHeight: '1.6' }}>corporate@globalride.app<br />+1 (800) 123-8910</p>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Form */}
                    <div style={{ flex: '2 1 500px', backgroundColor: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e5e5' }}>
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>Send us a Message</h2>
                        <p style={{ color: '#666', marginBottom: '32px' }}>Fill out the form below and an agent will reach out to you within 2-4 hours.</p>

                        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                                <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '14px', fontWeight: 600, color: '#444' }}>First Name</label>
                                    <input type="text" placeholder="John" style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', outline: 'none' }} />
                                </div>
                                <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '14px', fontWeight: 600, color: '#444' }}>Last Name</label>
                                    <input type="text" placeholder="Doe" style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', outline: 'none' }} />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '14px', fontWeight: 600, color: '#444' }}>Email Address</label>
                                <input type="email" placeholder="john.doe@example.com" style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', outline: 'none' }} />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '14px', fontWeight: 600, color: '#444' }}>Subject</label>
                                <select style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', outline: 'none', background: '#fff' }}>
                                    <option>General Enquiry</option>
                                    <option>Reservation Support</option>
                                    <option>Corporate Accounts</option>
                                    <option>Partnership & Affiliates</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '14px', fontWeight: 600, color: '#444' }}>Your Message</label>
                                <textarea rows="5" placeholder="How can we help you today?" style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', outline: 'none', resize: 'vertical' }}></textarea>
                            </div>

                            <button type="button" className="btn-primary" style={{ marginTop: '16px', fontWeight: 'bold' }}>
                                Submit Inquiry
                            </button>
                        </form>
                    </div>

                </div>
            </section>
        </>
    );
}
