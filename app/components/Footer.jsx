import Link from 'next/link';

export default function Footer() {
    return (
        <footer style={{
            backgroundColor: '#1f212b',
            color: '#ffffff',
            padding: '80px 24px 40px',
            fontFamily: 'Graphik, "Graphik Web", Arial, sans-serif'
        }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '80px' }}>

                    <div>
                        <Link href="/" className="logo" style={{
                            fontFamily: 'Jotia, Verdana, Geneva, sans-serif',
                            fontSize: '40px',
                            fontWeight: '100',
                            color: '#ffffff',
                            textDecoration: 'none',
                            letterSpacing: '1px',
                            display: 'block',
                            marginBottom: '20px'
                        }}>
                            Global<span style={{ color: 'var(--accent-gold)' }}>Ride</span>
                        </Link>
                        <p style={{ color: '#a0a2ad', fontSize: '14px', lineHeight: '24px', marginBottom: '20px' }}>
                            Your reliable partner for global taxi services, seamless airport transfers, corporate rides, and expert border crossings. Travel the world with ease.
                        </p>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', fontSize: '16px', fontWeight: 'bold', textDecoration: 'none' }}>FB</a>
                            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', fontSize: '16px', fontWeight: 'bold', textDecoration: 'none' }}>TW</a>
                            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', fontSize: '16px', fontWeight: 'bold', textDecoration: 'none' }}>IG</a>
                            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', fontSize: '16px', fontWeight: 'bold', textDecoration: 'none' }}>LI</a>
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontFamily: 'Jotia, Verdana, Geneva, sans-serif', fontSize: '20px', marginBottom: '24px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Discover Us</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '12px' }}><Link href="/about/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>About Us</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/destinations/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Global Destinations</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/corporate/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Corporate Travel</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/fleet/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Our Fleet</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/partners/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Become a Partner</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/affiliates/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Travel Affiliates</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontFamily: 'Jotia, Verdana, Geneva, sans-serif', fontSize: '20px', marginBottom: '24px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Services</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '12px' }}><Link href="/services/#airport" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Airport Transfers</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/services/#border" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Cross Border Rides</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/services/#tourist" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Tourist Spot Tours</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/contact/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>City-to-City Taxis</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontFamily: 'Jotia, Verdana, Geneva, sans-serif', fontSize: '20px', marginBottom: '24px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Contact & Support</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '12px' }}><Link href="/contact/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Contact Us</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/faq/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Help & FAQs</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/privacy/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Privacy Policy</Link></li>
                            <li style={{ marginBottom: '12px' }}><Link href="/terms/" style={{ color: '#a0a2ad', textDecoration: 'none', fontSize: '15px' }}>Terms & Conditions</Link></li>
                        </ul>
                    </div>

                </div>

                <div style={{ borderTop: '1px solid #333', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
                    <p style={{ color: '#a0a2ad', fontSize: '14px', margin: 0 }}>
                        &copy; {new Date().getFullYear()} GlobalRide Worldwide Services. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', color: '#a0a2ad', fontSize: '14px' }}>
                        <span>Powered By Excellence</span>
                        <span>|</span>
                        <span>Designed for the World</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
