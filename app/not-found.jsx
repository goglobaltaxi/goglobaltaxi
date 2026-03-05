import Link from 'next/link';

export default function NotFound() {
    return (
        <section className="hero" style={{ minHeight: '80vh', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f9f9f9', border: 'none' }}>
            <div className="hero-content" style={{ textAlign: 'center', maxWidth: '600px' }}>
                <h1 style={{ fontSize: '80px', color: 'var(--primary-maroon)', marginBottom: '10px', fontWeight: 'bold' }}>404</h1>
                <h2 style={{ fontSize: '32px', color: '#1f212b', marginBottom: '20px' }}>Oops! Wrong turn.</h2>
                <p style={{ fontSize: '18px', color: '#555', marginBottom: '40px', lineHeight: '1.6' }}>
                    It seems you've taken a detour into uncharted territory. Let's get you back on the road and heading in the right direction.
                </p>
                <Link href="/" className="btn-primary" style={{ padding: '16px 32px', fontSize: '16px', fontWeight: 'bold' }}>
                    Return to Homepage
                </Link>
            </div>
        </section>
    );
}
