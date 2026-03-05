import fs from 'fs';
import path from 'path';
import BookingWidget from '../../components/BookingWidget';

export async function generateMetadata({ params }) {
    const { country, city } = params;
    const countryName = country.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const cityName = city.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    // Ensure base URL matches production later
    const baseUrl = 'https://goglobalride.com';
    const canonicalUrl = `${baseUrl}/${country}/${city}/`;

    // Dynamic Freshness dates
    const currentDate = new Date().toISOString();

    return {
        title: `Taxi Service in ${cityName} | Airport Transfer & Private Driver`,
        description: `Book reliable taxi service in ${cityName}. Airport transfers, hotel pickup, tourist rides and intercity transportation across ${countryName}. Secure your ride today.`,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: `Taxi Service in ${cityName} | Airport Transfer & Private Driver`,
            description: `Book reliable taxi service in ${cityName}. Airport transfers, hotel pickup, tourist rides and intercity transportation across ${countryName}.`,
            url: canonicalUrl,
            siteName: 'Global Ride',
            type: 'article',
            publishedTime: '2024-01-01T00:00:00.000Z',
            modifiedTime: currentDate,
            images: [
                {
                    url: `${baseUrl}/images/social-share.jpg`, // Default fallback placeholder
                    width: 1200,
                    height: 630,
                    alt: `Taxi Service in ${cityName}`,
                }
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `Taxi Service in ${cityName}`,
            description: `Book reliable taxi service in ${cityName}, ${countryName}.`,
        }
    };
}

export default async function CityPage({ params }) {
    const { country, city } = params;

    let cityData = { airports: [], borders: [], touristSpots: [] };
    let topCities = [];

    try {
        const dbPath = path.join(process.cwd(), `app/data/world/${country.toLowerCase()}.json`);
        if (fs.existsSync(dbPath)) {
            const fileContent = fs.readFileSync(dbPath, 'utf-8');
            const countryDb = JSON.parse(fileContent);

            const cityKey = Object.keys(countryDb.cities).find(k => k.toLowerCase() === city.toLowerCase() || k.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '') === city.toLowerCase());
            if (cityKey && countryDb.cities[cityKey]) {
                cityData = countryDb.cities[cityKey];
            }

            // Extract top 12 cities for cross-linking
            topCities = Object.keys(countryDb.cities).sort().slice(0, 12);
        }
    } catch (e) {
        console.error("Error fetching city data:", e);
    }

    const airportsText = cityData.airports && cityData.airports.length > 0
        ? ` Whether you are arriving at or departing from **${cityData.airports.slice(0, 3).join(', ')}**, our local drivers monitor your flight status in real-time, meaning your driver will be there waiting at the arrivals hall with a name sign, ready to assist with your luggage.`
        : ` Our drivers monitor your flight status in real-time, so even if you land early or face delays, your driver will be there waiting at the arrivals hall with a name sign, ready to assist with your luggage.`;

    const touristText = cityData.touristSpots && cityData.touristSpots.length > 0
        ? ` Want to visit iconic tourist spots like **${cityData.touristSpots.slice(0, 3).join(', ')}**, or bespoke shopping centers around ${cityName}? Our private chauffeur service is the ultimate way to travel in comfort and style without rushing.`
        : ` Whether you want to visit iconic tourist spots, historical landmarks, or simply go on a bespoke shopping trip around ${cityName}, our private chauffeur service is the ultimate way to travel in comfort and style without rushing.`;

    // Format names
    const countryName = country.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const cityName = city.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    // Freshness markers
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const isoDate = new Date().toISOString();

    const services = [
        {
            title: 'Airport Transfers',
            slug: 'airports',
            desc: `Prompt and comfortable pick-ups and drop-offs to all major airports near ${cityName}.`,
        },
        {
            title: 'Border Crossings',
            slug: 'borders',
            desc: `Safe and completely hassle-free border crossing transport from ${cityName}.`,
        },
        {
            title: 'Tourist Spots',
            slug: 'tourist-spots',
            desc: `Discover the top sights around ${cityName} with our knowledgeable local drivers.`,
        },
        {
            title: 'Airport to Hotel Transfers',
            slug: 'airport-to-hotel',
            desc: `Direct, private transfers from the airport straight to your hotel in ${cityName}.`,
        }
    ];

    const faqs = [
        {
            q: `What types of premium taxi services do you offer in ${cityName}?`,
            a: `We offer a wide range of reliable transport solutions in ${cityName}, including standard city rides, VIP airport transfers, executive sedans for corporate events, and guided tours to popular regional tourist spots.`
        },
        {
            q: `What is the most reliable way to book an airport transfer for a large group or family from ${cityName}?`,
            a: `For groups traveling with excess luggage from ${cityName}, we provide specialized executive minivans and minibuses. We highly recommend pre-booking these larger vehicles via our direct WhatsApp dispatch to ensure ample luggage space and group travel comfort.`
        },
        {
            q: `Can I hire a private chauffeur in ${cityName} for a full day of sightseeing or business meetings?`,
            a: `Yes, you can easily hire a dedicated private driver in ${cityName} on an hourly or full-day basis. This service is ideal for executives attending multiple meetings or tourists looking to visit bespoke landmarks without the stress of navigating unfamiliar local traffic.`
        },
        {
            q: `How do your cross-border transport services from ${cityName} handle luggage and transit checkpoints?`,
            a: `When booking an international border transfer from ${cityName}, our expert drivers handle all standard and oversized luggage securely. They are highly experienced with regional border protocols and will guide you smoothly through customs checkpoints to minimize transit delays.`
        },
        {
            q: `Are your airport-to-hotel transfer services available 24/7 in ${cityName}?`,
            a: `Absolutely. We actively track inbound flight statuses to ${cityName}. Even if you experience extreme delays or land at midnight, your dedicated driver will be waiting patiently at the arrivals hall with a name sign, ready to take you directly to your hotel.`
        }
    ];

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://goglobalride.com/" },
            { "@type": "ListItem", "position": 2, "name": countryName, "item": `https://goglobalride.com/${country}/` },
            { "@type": "ListItem", "position": 3, "name": cityName, "item": `https://goglobalride.com/${country}/${city}/` },
            { "@type": "ListItem", "position": 4, "name": "Taxi Services & Transfers", "item": `https://goglobalride.com/${country}/${city}/` }
        ]
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "dateModified": isoDate,
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
            }
        }))
    };

    const webPageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `Taxi Service in ${cityName}`,
        "url": `https://goglobalride.com/${country}/${city}/`,
        "dateModified": isoDate
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <div className="container breadcrumbs">
                <a href="/">Home</a> <span>/</span> <a href={`/${country}/`}>{countryName}</a> <span>/</span> <span>{cityName}</span>
            </div>

            <section className="hero" style={{ minHeight: '60vh', padding: '40px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
                    <div style={{ textAlign: 'center', color: '#fff' }}>
                        <h1 className="hero-title">Taxi service in {cityName}</h1>
                        <p className="hero-subtitle">
                            Reliable and premium taxi services covering {cityName}, {countryName}.
                        </p>
                    </div>
                    <BookingWidget prefilledPickup={`${cityName}, ${countryName}`} />
                </div>
            </section>

            {/* NEW INTRO SECTION */}
            <article className="page-section" aria-labelledby="intro-heading" style={{ backgroundColor: '#ffffff', padding: '40px 0' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
                        <h2 id="intro-heading" style={{ fontSize: '2rem', color: 'var(--primary-maroon)', fontFamily: 'Jotia, sans-serif', margin: 0 }}>About Our {cityName} Service</h2>
                        <span style={{ fontSize: '0.85rem', color: '#666', backgroundColor: '#f0f0f0', padding: '6px 12px', borderRadius: '4px', border: '1px solid #ddd' }}>
                            <span style={{ marginRight: '6px' }}>🔄</span> Last Updated: {formattedDate}
                        </span>
                    </div>
                    <div style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#444' }}>
                        <p style={{ marginBottom: '20px' }}>
                            Welcome to the most reliable <strong>Taxi service in {cityName}</strong>. Whether you are traveling for business, exploring local tourist destinations, or just need a quick and safe ride across town, our premium transportation network has you covered. We specialize in providing highly professional, comfortable, and punctual taxi and transfer services throughout {cityName} and the wider {countryName} region.
                        </p>
                        <p>
                            Booking a taxi in {cityName} has never been easier. With our 24/7 direct WhatsApp dispatch system, you get an instant response, transparent fixed pricing, and a guarantee that your driver will be waiting for you exactly when and where you need them. Say goodbye to the hassle of unpredictable local cabs and say hello to a seamless, premium travel experience.
                        </p>
                    </div>
                </div>
            </article>

            {/* EXPANDED SERVICES SECTION */}
            <section className="page-section" aria-labelledby="services-heading" style={{ backgroundColor: '#f9f9f9', padding: '60px 0' }}>
                <div className="container">
                    <h2 id="services-heading" className="section-title">Comprehensive Transport Services in {cityName}</h2>
                    <p className="section-subtitle">Tailored travel solutions to meet every possible requirement in {cityName}.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '40px' }}>

                        {/* Service 1: Airport Transfer */}
                        <article aria-labelledby="airport-service" style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                            <h3 id="airport-service" style={{ fontSize: '1.8rem', color: 'var(--primary-maroon)', marginBottom: '16px', fontFamily: 'Jotia, sans-serif' }}>Airport Transfer in {cityName}</h3>
                            <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#555', marginBottom: '20px' }}>
                                Navigating through airports can be stressful, but our dedicated <strong>Airport Transfer in {cityName}</strong> ensures that your journey begins and ends perfectly. We offer dependable pick-ups and drop-offs to all major airports servicing {cityName}.{airportsText}
                            </p>
                            <a href={`/${country}/${city}/airports/`} className="btn-primary" style={{ display: 'inline-block', padding: '10px 24px', textDecoration: 'none', borderRadius: '4px' }}>Book {cityName} Airport Taxi</a>
                        </article>

                        {/* Service 2: Hotel Transfer */}
                        <article aria-labelledby="hotel-service" style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                            <h3 id="hotel-service" style={{ fontSize: '1.8rem', color: 'var(--primary-maroon)', marginBottom: '16px', fontFamily: 'Jotia, sans-serif' }}>Book a Taxi from {cityName} Airport to Hotel</h3>
                            <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#555', marginBottom: '20px' }}>
                                Arriving in a new city requires a smooth transition to your accommodation. Our specialized <strong>airport-to-hotel transfer service in {cityName}</strong> is designed to offer maximum convenience. Skip the long taxi queues outside the terminal and step straight into a pre-booked, climate-controlled vehicle. We partner with top-rated drivers to ensure that you are transported directly to the doorstep of your hotel or private address in {cityName} safely and securely.
                            </p>
                            <a href={`/${country}/${city}/airport-to-hotel/`} className="btn-primary" style={{ display: 'inline-block', padding: '10px 24px', textDecoration: 'none', borderRadius: '4px' }}>Book Hotel Transfer</a>
                        </article>

                        {/* Service 3: Tourist Rides / Private Driver */}
                        <article aria-labelledby="tourist-service" style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                            <h3 id="tourist-service" style={{ fontSize: '1.8rem', color: 'var(--primary-maroon)', marginBottom: '16px', fontFamily: 'Jotia, sans-serif' }}>Private Driver in {cityName} & Tourist Rides</h3>
                            <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#555', marginBottom: '20px' }}>
                                Want to explore everything {cityName} has to offer? Hire a <strong>Private Driver in {cityName}</strong> for hourly or daily bookings. Our local drivers possess exceptional geographical knowledge, meaning they know all the best routes and hidden gems.{touristText}
                            </p>
                            <a href={`/${country}/${city}/tourist-spots/`} className="btn-primary" style={{ display: 'inline-block', padding: '10px 24px', textDecoration: 'none', borderRadius: '4px' }}>Explore {cityName} Tourist Spots</a>
                        </article>

                        {/* Service 4: Border Crossings (if applicable) */}
                        <article aria-labelledby="border-service" style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                            <h3 id="border-service" style={{ fontSize: '1.8rem', color: 'var(--primary-maroon)', marginBottom: '16px', fontFamily: 'Jotia, sans-serif' }}>Border Crossing Transport from {cityName}</h3>
                            <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#555', marginBottom: '20px' }}>
                                For travelers needing to cross international borders, we provide completely hassle-free border crossing taxi services departing from {cityName}. Our specialized drivers are fully versed in regional border protocols and transit documentation, ensuring that your international transit is as smooth and fast as possible.
                            </p>
                            <a href={`/${country}/${city}/borders/`} className="btn-primary" style={{ display: 'inline-block', padding: '10px 24px', textDecoration: 'none', borderRadius: '4px' }}>View Border Crossings</a>
                        </article>

                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US SECTION */}
            <section className="page-section" style={{ backgroundColor: '#ffffff' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <h2 className="section-title">Why Choose Our {cityName} Taxi Service?</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '40px' }}>
                        <div style={{ padding: '20px', borderLeft: '3px solid var(--accent-gold)' }}>
                            <h4 style={{ fontSize: '1.2rem', marginBottom: '10px', color: '#1f212b' }}>Transparent Fixed Pricing</h4>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>No hidden fees, no surge pricing. The rate you are quoted for your ride in {cityName} is exactly what you pay.</p>
                        </div>
                        <div style={{ padding: '20px', borderLeft: '3px solid var(--accent-gold)' }}>
                            <h4 style={{ fontSize: '1.2rem', marginBottom: '10px', color: '#1f212b' }}>Professional Local Drivers</h4>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>All drivers operating in {cityName} are fully vetted, licensed, and experts at navigating local traffic efficiency.</p>
                        </div>
                        <div style={{ padding: '20px', borderLeft: '3px solid var(--accent-gold)' }}>
                            <h4 style={{ fontSize: '1.2rem', marginBottom: '10px', color: '#1f212b' }}>24/7 Availability</h4>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Day or night, our vehicles and customer support team are standing by to fulfill your transport needs across {countryName}.</p>
                        </div>
                        <div style={{ padding: '20px', borderLeft: '3px solid var(--accent-gold)' }}>
                            <h4 style={{ fontSize: '1.2rem', marginBottom: '10px', color: '#1f212b' }}>Easy WhatsApp Booking</h4>
                            <p style={{ color: '#555', lineHeight: '1.6' }}>Book instantly via WhatsApp. Get real-time updates and direct communication with your driver in seconds.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ SECTION */}
            <section className="page-section" style={{ backgroundColor: '#f9f9f9' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <p className="section-subtitle">Common queries about booking a taxi in {cityName}, {countryName}</p>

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

            {/* INTERNAL LINKS (FOOTER LEVEL of content) */}
            <section className="page-section" style={{ backgroundColor: '#1f212b', color: '#fff', padding: '60px 24px' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '20px', fontFamily: 'Jotia, sans-serif', color: '#fff' }}>Ready to travel in {cityName}?</h2>
                    <p style={{ fontSize: '1.1rem', color: '#ccc', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
                        Experience the best transport service {countryName} has to offer.
                    </p>

                    {/* Highly relevant Service links */}
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px', paddingBottom: '30px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <a href={`/${country}/${city}/airports/`} style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 500 }}>{cityName} Airports</a>
                        <span style={{ color: '#666' }}>|</span>
                        <a href={`/${country}/${city}/tourist-spots/`} style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 500 }}>{cityName} Tourist Spots</a>
                        <span style={{ color: '#666' }}>|</span>
                        <a href={`/${country}/${city}/borders/`} style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 500 }}>{cityName} Borders</a>
                        <span style={{ color: '#666' }}>|</span>
                        <a href={`/${country}/${city}/airport-to-hotel/`} style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 500 }}>{cityName} Airport to Hotel</a>
                    </div>

                    {/* Top Cities Cross-linking */}
                    {topCities.length > 0 && (
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px', fontFamily: 'Graphik, sans-serif', fontWeight: 400 }}>Top Cities in {countryName}</h3>
                            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                {topCities.map(topCity => {
                                    const topCitySlug = topCity.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
                                    return (
                                        <a key={topCity} href={`/${country}/${topCitySlug}/`} style={{ color: '#aaa', textDecoration: 'none', fontSize: '0.95rem' }}>
                                            Taxi in {topCity}
                                        </a>
                                    )
                                })}
                            </div>
                            <div style={{ marginTop: '30px' }}>
                                <a href={`/${country}/`} style={{ color: 'var(--accent-gold)', textDecoration: 'underline', fontSize: '1rem' }}>View all cities in {countryName}</a>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
