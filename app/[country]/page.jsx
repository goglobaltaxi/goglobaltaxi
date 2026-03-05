import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import BookingWidget from '../components/BookingWidget';

export async function generateMetadata({ params }) {
    const { country } = params;
    const countryName = country.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    const baseUrl = 'https://goglobalride.com';
    const canonicalUrl = `${baseUrl}/${country}/`;

    return {
        title: `${countryName} Taxi Services & Airport Transfers | Global Ride`,
        description: `Book premium taxi services, airport transfers, and long-distance rides across ${countryName}. Secure, reliable, and professional transportation.`,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: `${countryName} Taxi Services & Airport Transfers | Global Ride`,
            description: `Book premium taxi services, airport transfers, and long-distance rides across ${countryName}.`,
            url: canonicalUrl,
            siteName: 'Global Ride',
            type: 'website',
            images: [
                {
                    url: `${baseUrl}/images/social-share.jpg`,
                    width: 1200,
                    height: 630,
                    alt: `Taxi Service in ${countryName}`,
                }
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `Taxi Service in ${countryName}`,
            description: `Book reliable taxi service in ${countryName}.`,
        }
    };
}

export default async function CountryPage({ params }) {
    const { country } = params;

    let countryDb = null;
    let citiesList = [];

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const fileContent = fs.readFileSync(dbPath, 'utf-8');
            countryDb = JSON.parse(fileContent);
            citiesList = Object.keys(countryDb.cities).sort();

            // Limit to 150 cities to avoid overloading page
            if (citiesList.length > 150) {
                citiesList = citiesList.slice(0, 150);
            }
        }
    } catch (e) {
        console.error("Error reading country db:", e);
    }

    if (!countryDb) {
        return notFound();
    }

    const titleStr = countryDb.country;

    const faqs = [
        {
            q: `How do I book a taxi in ${titleStr}?`,
            a: `You can securely book a taxi in anywhere in ${titleStr} through our online platform. Just select your destination city above, choose your required service, and enter your trip details.`
        },
        {
            q: `Is it safe to use your taxi services in ${titleStr}?`,
            a: `Yes, safety is our priority. All of our drivers operating in ${titleStr} are fully vetted, licensed, and deeply knowledgeable about the local roads to ensure you have a safe and pleasant journey.`
        },
        {
            q: `What kinds of services are available in ${titleStr}?`,
            a: `Across ${titleStr}, we offer standard point-to-point transfers, dedicated airport pickups, cross-border rides where applicable, and exclusive tours to local tourist destinations.`
        },
        {
            q: `Can I book an airport transfer ahead of time in ${titleStr}?`,
            a: `Absolutely! We highly recommend booking your airport transfer in advance so that one of our local drivers in ${titleStr} is waiting for you the moment you arrive.`
        }
    ];

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://goglobalride.com/" },
            { "@type": "ListItem", "position": 2, "name": titleStr, "item": `https://goglobalride.com/${country}/` }
        ]
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
            }
        }))
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <span>{titleStr}</span>
            </div>

            <section className="hero" style={{ minHeight: '60vh', padding: '40px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
                    <div style={{ textAlign: 'center', color: '#fff' }}>
                        <h1 className="hero-title">{titleStr} Taxi Services</h1>
                        <p className="hero-subtitle">
                            Book the best and most reliable rides in {titleStr}. Select a city or service below.
                        </p>
                    </div>
                    <BookingWidget prefilledPickup={`Any Airport in ${titleStr}`} />
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: '#f9f9f9' }}>
                <div className="container">
                    <h2 className="section-title">Our Services in {titleStr}</h2>
                    <p className="section-subtitle">Explore nation-wide transport solutions</p>

                    <div className="grid-cards">
                        <a href={`/${country}/airports/`} className="card" style={{ textDecoration: 'none' }}>
                            <h3 className="card-title">Airport Transfers</h3>
                            <p className="card-desc">Reliable pickups and drop-offs to all major airports operating across {titleStr}.</p>
                            <div className="card-link">View All Airports</div>
                        </a>
                        <a href={`/${country}/borders/`} className="card" style={{ textDecoration: 'none' }}>
                            <h3 className="card-title">Border Crossings</h3>
                            <p className="card-desc">Safe testing, documentation and cross-border transport everywhere in {titleStr}.</p>
                            <div className="card-link">View Border Crossings</div>
                        </a>
                        <a href={`/${country}/tourist-spots/`} className="card" style={{ textDecoration: 'none' }}>
                            <h3 className="card-title">Tourist Spots</h3>
                            <p className="card-desc">Exclusive private tours to the most popular destinations around {titleStr}.</p>
                            <div className="card-link">View Tourist Spots</div>
                        </a>
                    </div>
                </div>
            </section>

            <section className="page-section">
                <div className="container">
                    {citiesList.length > 0 ? (
                        <>
                            <h2 className="section-title">Available Cities in {titleStr}</h2>
                            <p className="section-subtitle">Select a city to explore local transport options.</p>
                            <div className="grid-cards">
                                {citiesList.map((city, idx) => {
                                    const citySlug = city.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
                                    return (
                                        <a key={idx} href={`/${country}/${citySlug}/`} className="card" style={{ textDecoration: 'none' }}>
                                            <h3 className="card-title" style={{ fontSize: '1.4rem' }}>Taxi service in {city}</h3>
                                            <p className="card-desc">Comprehensive taxi and transfer services in {city}.</p>
                                            <div className="card-link">Explore {city}</div>
                                        </a>
                                    );
                                })}
                            </div>
                        </>
                    ) : (
                        // Render generic fallback layout if NO data is found anywhere
                        <div style={{ textAlign: 'center', padding: '60px 0' }}>
                            <h2 className="section-title">Explore {titleStr}</h2>
                            <p style={{ fontSize: '1.2rem', color: '#666' }}>We provide comprehensive transport across main cities in {titleStr}. Contact us for custom bookings.</p>
                        </div>
                    )}
                </div>
            </section>

            <section className="page-section" style={{ backgroundColor: '#ffffff' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <p className="section-subtitle">Common queries about transport in {titleStr}</p>

                    <div className="faq-section">
                        {faqs.map((faq, idx) => (
                            <details key={idx} className="faq-item">
                                <summary>{faq.q}</summary>
                                <p>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
