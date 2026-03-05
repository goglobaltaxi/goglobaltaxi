import Link from 'next/link';

export const metadata = {
    title: 'About Us | Global Ride',
    description: 'Learn more about Global Ride, your trusted partner for premium transportation services worldwide.',
};

export default function AboutPage() {
    return (
        <>
            <section className="hero" style={{ minHeight: '50vh', padding: '40px 24px', backgroundPosition: 'center 30%' }}>
                <div className="hero-content">
                    <h1 className="hero-title">About GlobalRide</h1>
                    <p className="hero-subtitle">
                        Pioneering the future of global mobility with premium, safe, and reliable transportation solutions.
                    </p>
                </div>
            </section>

            <section className="page-section">
                <div className="container" style={{ maxWidth: '900px' }}>
                    <h2 className="section-title">Who We Are</h2>
                    <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.8', marginBottom: '24px' }}>
                        Welcome to GlobalRide. We are a premier global transportation network dedicated to providing seamless travel experiences across the world. Our mission is to bridge the gap between reliable local transport and international travel standards, ensuring that whether you are landing at JFK, cross-bordering in Europe, or taking a historic tour in Rome, you receive the same exemplary level of service.
                    </p>
                    <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.8', marginBottom: '40px' }}>
                        With a robust network spanning hundreds of cities, we connect you with vetted, licensed local experts who pride themselves on safety, punctuality, and luxury.
                    </p>

                    <h2 className="section-title">Our Core Values</h2>
                    <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                        <div className="card" style={{ cursor: 'default' }}>
                            <h3 className="card-title">Safety First</h3>
                            <p className="card-desc">Every vehicle in our fleet undergoes rigorous inspections and all drivers are meticulously vetted and licensed.</p>
                        </div>
                        <div className="card" style={{ cursor: 'default' }}>
                            <h3 className="card-title">Global Standards</h3>
                            <p className="card-desc">We ensure a uniform, high-quality experience regardless of which border you cross or which city you land in.</p>
                        </div>
                        <div className="card" style={{ cursor: 'default' }}>
                            <h3 className="card-title">Customer Excellence</h3>
                            <p className="card-desc">Our 24/7 dedicated support team is always standing by to guarantee your journey is smooth and memorable.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: 'var(--primary-maroon)', color: '#fff', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontFamily: 'Jotia, Verdana, Geneva, sans-serif', fontSize: '36px', marginBottom: '16px' }}>Ready to experience the difference?</h2>
                    <p style={{ fontSize: '18px', color: '#f0f0f0', marginBottom: '32px' }}>Book your next premium ride and travel the world with confidence.</p>
                    <Link href="/" className="btn-primary" style={{ backgroundColor: '#fff', color: 'var(--primary-maroon)', fontWeight: 'bold' }}>
                        Book Now
                    </Link>
                </div>
            </section>
        </>
    );
}
