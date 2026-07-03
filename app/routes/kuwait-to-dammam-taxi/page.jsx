import BookingWidget from '../../components/BookingWidget';

export const metadata = {
    title: 'Kuwait to Dammam Taxi Service | Pre-Booked Private Car',
    description: 'Book a reliable private taxi from Kuwait City to Dammam. Door-to-door cross-border transfers, executive sedans, family SUVs, and hassle-free border crossing assistance. Get a quote today.',
    alternates: {
        canonical: 'https://airporttraveltaxis.com/routes/kuwait-to-dammam-taxi/',
    },
    openGraph: {
        title: 'Kuwait to Dammam Taxi Service | Pre-Booked Private Car',
        description: 'Book a reliable private taxi from Kuwait City to Dammam. Door-to-door cross-border transfers, executive sedans, family SUVs, and hassle-free border crossing assistance.',
        url: 'https://airporttraveltaxis.com/routes/kuwait-to-dammam-taxi/',
        siteName: 'Airport Travel Taxis',
        type: 'article',
        images: [
            {
                url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200&h=630',
                width: 1200,
                height: 630,
                alt: 'Kuwait to Dammam Taxi Service',
            }
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Kuwait to Dammam Taxi Service | Pre-Booked Private Car',
        description: 'Book a reliable private taxi from Kuwait City to Dammam. Door-to-door cross-border transfers.',
    }
};

export default function KuwaitToDammamRoutePage() {
    const routeDetails = [
        { label: 'Departure Location', value: 'Kuwait City, Kuwait (Any Hotel, Home, or Airport)' },
        { label: 'Destination Location', value: 'Dammam, Saudi Arabia (Any Hotel, Home, or DMM Airport)' },
        { label: 'Total Distance', value: 'Approximately 410 km (255 miles)' },
        { label: 'Estimated Drive Time', value: '4.5 Hours (Subject to border control times)' },
        { label: 'Border Crossings', value: 'Nuwaiseeb Border Point (Kuwait) & Khafji Customs (Saudi Arabia)' },
        { label: 'Service Availability', value: '24 Hours / 7 Days (Pre-booking required)' },
        { label: 'Service Type', value: 'Private Door-to-Door Chauffeur Service (No sharing)' },
        { label: 'Driver Languages', value: 'English & Arabic (Professional & vetted)' }
    ];

    const fleetDetails = [
        {
            type: 'Standard Sedan',
            models: 'Toyota Camry, Hyundai Sonata, or similar',
            passengers: '3 Passengers',
            luggage: '2 Large Bags',
            priceKwd: '95 KWD',
            priceSar: '1,160 SAR',
            priceUsd: '$310 USD',
            waText: 'Hi, I would like to book a Standard Sedan from Kuwait to Dammam.'
        },
        {
            type: 'Executive Sedan',
            models: 'Lexus ES, Mercedes E-Class, or similar',
            passengers: '3 Passengers',
            luggage: '2 Large Bags',
            priceKwd: '125 KWD',
            priceSar: '1,530 SAR',
            priceUsd: '$410 USD',
            waText: 'Hi, I would like to book an Executive Sedan from Kuwait to Dammam.'
        },
        {
            type: 'Family SUV',
            models: 'Chevrolet Tahoe, GMC Yukon, or similar',
            passengers: '6 Passengers',
            luggage: '5 Large Bags',
            priceKwd: '145 KWD',
            priceSar: '1,770 SAR',
            priceUsd: '$475 USD',
            waText: 'Hi, I would like to book a Family SUV from Kuwait to Dammam.'
        },
        {
            type: 'Luxury Minivan',
            models: 'Hyundai H1, Toyota HiAce, or similar',
            passengers: '8 Passengers',
            luggage: '7 Large Bags',
            priceKwd: '175 KWD',
            priceSar: '2,130 SAR',
            priceUsd: '$570 USD',
            waText: 'Hi, I would like to book a Luxury Minivan from Kuwait to Dammam.'
        }
    ];

    const faqs = [
        {
            q: 'Do I stay in the same vehicle for the entire journey from Kuwait to Dammam?',
            a: 'Yes. This is a direct, private door-to-door transfer. You and your luggage remain in the same climate-controlled vehicle for the entire duration of the trip, including during the border crossing control clearance.'
        },
        {
            q: 'Which border crossings are used between Kuwait and Saudi Arabia?',
            a: 'The route goes through the Nuwaiseeb border crossing on the Kuwaiti side and the Khafji border crossing on the Saudi Arabian side. Our experienced drivers guide you through both exit and entry checkpoints.'
        },
        {
            q: 'What travel documents do I need to prepare for the road border crossing?',
            a: 'All passengers must carry their physical, valid passport. Depending on your nationality, you will also need a valid Saudi visa (such as an eVisa or GCC Resident Visa) and your civil ID. We recommend keeping printed copies of all documents.'
        },
        {
            q: 'How long does the border crossing process take?',
            a: 'On average, clearing both customs and immigration takes between 30 to 60 minutes. However, during weekends, public holidays, or peak hours, it can take longer. Your driver will assist in making the process as quick as possible.'
        },
        {
            q: 'Is this taxi service available 24/7?',
            a: 'Yes, our private chauffeur services are available 24 hours a day, 7 days a week. We highly recommend booking at least 24 to 48 hours in advance to guarantee vehicle availability and dispatch.'
        },
        {
            q: 'Can we stop for breaks or refreshments along the way?',
            a: 'Absolutely. Since this is a private transfer just for you and your group, you can request your driver to stop at gas stations, cafes, or rest areas along the highway for refreshments or washroom breaks.'
        }
    ];

    // Schema structures for SEO
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://airporttraveltaxis.com/" },
            { "@type": "ListItem", "position": 2, "name": "Routes", "item": "https://airporttraveltaxis.com/routes/" },
            { "@type": "ListItem", "position": 3, "name": "Kuwait to Dammam Taxi", "item": "https://airporttraveltaxis.com/routes/kuwait-to-dammam-taxi/" }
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

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "TaxiService",
        "name": "Kuwait to Dammam Taxi Service",
        "description": "Pre-booked, cross-border private chauffeur transfer from Kuwait City to Dammam.",
        "provider": {
            "@type": "LocalBusiness",
            "name": "Airport Travel Taxis",
            "url": "https://airporttraveltaxis.com"
        },
        "areaServed": [
            { "@type": "Country", "name": "Kuwait" },
            { "@type": "Country", "name": "Saudi Arabia" }
        ],
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "KWD",
            "lowPrice": "95",
            "highPrice": "175",
            "offerCount": "4"
        }
    };

    return (
        <>
            {/* SEO Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />

            {/* Custom Styles overlay for headers, tables and cards */}
            <style dangerouslySetInnerHTML={{ __html: `
                .route-h2 {
                    color: var(--primary-maroon) !important;
                    font-family: Jotia, Verdana, Geneva, sans-serif !important;
                    font-size: 2.2rem !important;
                    line-height: 1.3 !important;
                    margin-bottom: 20px !important;
                    font-weight: 500 !important;
                }
                .route-h3 {
                    color: var(--primary-maroon) !important;
                    font-family: Jotia, Verdana, Geneva, sans-serif !important;
                    font-size: 1.6rem !important;
                    line-height: 1.4 !important;
                    margin-bottom: 16px !important;
                    font-weight: 500 !important;
                }
                .route-p {
                    font-family: Graphik, "Graphik Web", Arial, sans-serif !important;
                    font-size: 16px !important;
                    line-height: 1.7 !important;
                    color: #2c2e35 !important;
                    margin-bottom: 18px !important;
                }
                .cta-wa-btn {
                    display: inline-block;
                    background-color: #ffffff;
                    color: var(--primary-maroon) !important;
                    font-weight: 700;
                    font-size: 16px;
                    text-transform: uppercase;
                    padding: 16px 36px;
                    border-radius: 4px;
                    transition: all 0.3s ease;
                    border: 1px solid #ffffff;
                    text-decoration: none;
                }
                .cta-wa-btn:hover {
                    background-color: var(--accent-gold);
                    color: #ffffff !important;
                    border-color: var(--accent-gold);
                }
                .cta-mail-btn {
                    display: inline-block;
                    background-color: transparent;
                    color: #ffffff !important;
                    font-weight: 700;
                    font-size: 16px;
                    text-transform: uppercase;
                    padding: 16px 36px;
                    border-radius: 4px;
                    transition: all 0.3s ease;
                    border: 2px solid #ffffff;
                    text-decoration: none;
                }
                .cta-mail-btn:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                }
                .route-table-wrapper {
                    overflow-x: auto;
                    margin: 30px 0 40px;
                    border-radius: 8px;
                    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.05);
                    border: 1px solid #e5e5e5;
                }
                .route-table {
                    width: 100%;
                    border-collapse: collapse;
                    text-align: left;
                    font-family: 'Jost', sans-serif;
                    background-color: #ffffff;
                }
                .route-table th {
                    background-color: var(--primary-maroon);
                    color: #ffffff;
                    font-weight: 600;
                    padding: 16px 20px;
                    font-size: 15px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    border: none;
                }
                .route-table td {
                    padding: 16px 20px;
                    border-bottom: 1px solid #eeeeee;
                    color: #333333;
                    font-size: 15px;
                    line-height: 1.5;
                }
                .route-table tr:last-child td {
                    border-bottom: none;
                }
                .route-table tr:nth-child(even) td {
                    background-color: #fcfcfc;
                }
                .route-table tr:hover td {
                    background-color: #f5f6f8;
                }
                .pricing-table th {
                    background-color: #1f212b;
                }
                .table-btn {
                    background-color: var(--primary-maroon);
                    color: #ffffff !important;
                    padding: 8px 16px;
                    border-radius: 4px;
                    font-size: 13px;
                    font-weight: 600;
                    text-transform: uppercase;
                    display: inline-block;
                    transition: all 0.3s ease;
                }
                .table-btn:hover {
                    background-color: var(--primary-maroon-hover);
                    transform: translateY(-1px);
                    box-shadow: 0 4px 8px rgba(138, 21, 56, 0.3);
                }
                .checklist-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    margin-bottom: 16px;
                }
                .checklist-icon {
                    color: var(--accent-gold);
                    font-size: 1.2rem;
                    line-height: 1;
                    margin-top: 2px;
                }
                .checklist-text strong {
                    color: #1f212b;
                }
            ` }} />

            {/* BREADCRUMB */}
            <div className="container breadcrumbs">
                <a href="/">Home</a>
                <span>/</span>
                <a href="/routes/">Routes</a>
                <span>/</span>
                <span>Kuwait to Dammam</span>
            </div>

            {/* HERO SECTION */}
            <section className="hero" style={{ minHeight: '55vh', padding: '60px 24px' }}>
                <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '35px' }}>
                    <div style={{ textAlign: 'center', color: '#fff' }}>
                        <h1 className="hero-title" style={{ fontSize: '3rem', margin: '0 0 16px', fontWeight: '500' }}>
                            Kuwait to Dammam Taxi Service
                        </h1>
                        <p className="hero-subtitle" style={{ fontSize: '1.2rem', margin: '0 auto', maxWidth: '750px' }}>
                            Experience a seamless, direct private car transfer from Kuwait City to Dammam. Secure, premium, and stress-free border crossing with professional drivers.
                        </p>
                    </div>
                    <BookingWidget prefilledPickup="Kuwait City, Kuwait" prefilledDropoff="Dammam, Saudi Arabia" />
                </div>
            </section>

            {/* ABOUT THE ROUTE & QUICK DETAILS */}
            <section className="page-section" style={{ backgroundColor: '#ffffff' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <h2 className="route-h2">About This Route</h2>
                    <p className="route-p">
                        Traveling between <strong>Kuwait City</strong> and <strong>Dammam, Saudi Arabia</strong> by road is a highly popular option for business travelers, GCC residents, and families who value comfort, privacy, and flexibility. Our pre-booked private transfer eliminates the stress of flights, security queues, and layovers, taking you directly from your doorstep in Kuwait to your destination in Dammam in about 4.5 hours.
                    </p>
                    <p className="route-p">
                        With our service, you sit back and relax in a single, high-quality, air-conditioned vehicle. There are no vehicle changes or bus transfers. Our professional drivers are fully vetted, possess extensive experience with cross-border regulations, and will handle all route logistics, helping you clear the checkpoints smoothly.
                    </p>

                    <h3 className="route-h3" style={{ marginTop: '40px' }}>Quick Route Summary</h3>
                    <div className="route-table-wrapper">
                        <table className="route-table">
                            <thead>
                                <tr>
                                    <th style={{ width: '35%' }}>Route Parameter</th>
                                    <th>Service Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {routeDetails.map((detail, index) => (
                                    <tr key={index}>
                                        <td><strong>{detail.label}</strong></td>
                                        <td>{detail.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* VEHICLES FLEET AND PRICING TABLE */}
            <section className="page-section" style={{ backgroundColor: '#f9f9f9', borderTop: '1px solid #eeeeee', borderBottom: '1px solid #eeeeee' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <h2 className="route-h2" style={{ textAlign: 'center' }}>Our Fleet & Estimated Fares</h2>
                    <p className="route-p" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 30px' }}>
                        Choose the vehicle that best suits your group size, luggage requirements, and budget. Fares are fixed, all-inclusive, and cover driver, fuel, and cross-border road permits.
                    </p>

                    <div className="route-table-wrapper">
                        <table className="route-table pricing-table">
                            <thead>
                                <tr>
                                    <th>Vehicle Category</th>
                                    <th>Capacity</th>
                                    <th>Luggage Limit</th>
                                    <th>KWD Price</th>
                                    <th>SAR Price</th>
                                    <th>Booking</th>
                                </tr>
                            </thead>
                            <tbody>
                                {fleetDetails.map((vehicle, index) => (
                                    <tr key={index}>
                                        <td>
                                            <strong>{vehicle.type}</strong>
                                            <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{vehicle.models}</div>
                                        </td>
                                        <td>{vehicle.passengers}</td>
                                        <td>{vehicle.luggage}</td>
                                        <td><strong style={{ color: 'var(--primary-maroon)' }}>{vehicle.priceKwd}</strong></td>
                                        <td><strong>{vehicle.priceSar}</strong></td>
                                        <td>
                                            <a
                                                href={`https://wa.me/966569487569?text=${encodeURIComponent(vehicle.waText)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="table-btn"
                                            >
                                                Book Now
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p style={{ fontSize: '13px', color: '#666', fontStyle: 'italic', textAlign: 'center', marginTop: '-20px' }}>
                        * Note: Prices are estimates and may vary slightly based on seasonal demand, holiday traffic delays, and precise pickup/dropoff addresses.
                    </p>
                </div>
            </section>

            {/* COMPARATIVE ANALYSIS & PRICE CHARTS */}
            <section className="page-section" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #eeeeee' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <h2 className="route-h2" style={{ textAlign: 'center' }}>Travel Cost & Option Comparison</h2>
                    <p className="route-p" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 40px' }}>
                        Is road transfer the right choice for you? See how our private taxi service compares to air travel and public buses in terms of cost, convenience, and time.
                    </p>

                    {/* Visual Cost Per Passenger Chart */}
                    <h3 className="route-h3" style={{ fontSize: '1.4rem', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '20px' }}>
                        Visual Cost Per Passenger (Assuming full capacity)
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                                <span>Flight (Single Passenger - KWI to DMM)</span>
                                <span>~65 KWD / Person</span>
                            </div>
                            <div style={{ height: '24px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '100%', height: '100%', backgroundColor: '#ef4444' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                                <span>Executive Sedan (3 Passengers sharing 125 KWD taxi)</span>
                                <span>~41.6 KWD / Person (Save 35%)</span>
                            </div>
                            <div style={{ height: '24px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '64%', height: '100%', backgroundColor: 'var(--accent-gold)' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                                <span>Family SUV (6 Passengers sharing 145 KWD taxi)</span>
                                <span>~24.1 KWD / Person (Save 63%)</span>
                            </div>
                            <div style={{ height: '24px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '37%', height: '100%', backgroundColor: '#22c55e' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                                <span>Luxury Minivan (8 Passengers sharing 175 KWD taxi)</span>
                                <span>~21.8 KWD / Person (Save 66%)</span>
                            </div>
                            <div style={{ height: '24px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '33%', height: '100%', backgroundColor: '#22c55e' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '14px', fontWeight: 600 }}>
                                <span>SAPTCO Public Bus (Single Passenger)</span>
                                <span>~15 KWD / Person (Lowest price but 10h+ travel & no comfort)</span>
                            </div>
                            <div style={{ height: '24px', backgroundColor: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '23%', height: '100%', backgroundColor: '#6b7280' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Mode Comparison Table */}
                    <div className="route-table-wrapper" style={{ marginTop: '20px' }}>
                        <table className="route-table">
                            <thead>
                                <tr>
                                    <th>Transport Mode</th>
                                    <th>Estimated Cost</th>
                                    <th>Total Time</th>
                                    <th>Door-to-Door?</th>
                                    <th>Luggage Policy</th>
                                    <th>Border Convenience</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Private Taxi (Our Service)</strong></td>
                                    <td><strong>95 - 175 KWD</strong> (flat vehicle rate)</td>
                                    <td><strong>4.5 Hours</strong></td>
                                    <td style={{ color: '#22c55e' }}><strong>Yes</strong></td>
                                    <td>Unlimited (depends on vehicle size)</td>
                                    <td style={{ color: '#22c55e' }}><strong>High</strong> (assisted by local driver)</td>
                                </tr>
                                <tr>
                                    <td><strong>Commercial Flight</strong></td>
                                    <td>50 - 110 KWD per person</td>
                                    <td>6 - 8 Hours (incl. airport wait times)</td>
                                    <td style={{ color: '#ef4444' }}>No</td>
                                    <td>Strict airline baggage limits</td>
                                    <td>Medium (immigration check at airport)</td>
                                </tr>
                                <tr>
                                    <td><strong>Public Bus / SAPTCO</strong></td>
                                    <td>15 - 20 KWD per person</td>
                                    <td>8 - 12 Hours</td>
                                    <td style={{ color: '#ef4444' }}>No</td>
                                    <td>Limited weight options</td>
                                    <td style={{ color: '#ef4444' }}>Low (long queues, must unload all bags)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Nearby Cities Rates */}
                    <h3 className="route-h3" style={{ marginTop: '40px' }}>Rates to Other Nearby Eastern Province Destinations</h3>
                    <p className="route-p">
                        We also provide seamless, pre-booked private cross-border transfers from Kuwait City to other cities within the Eastern Province of Saudi Arabia.
                    </p>
                    <div className="route-table-wrapper">
                        <table className="route-table">
                            <thead>
                                <tr>
                                    <th>Destination City</th>
                                    <th>Distance</th>
                                    <th>Estimated Duration</th>
                                    <th>Standard Sedan Rate</th>
                                    <th>Family SUV Rate</th>
                                    <th>Booking</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Al Khobar</strong></td>
                                    <td>~430 km</td>
                                    <td>~4.7 Hours</td>
                                    <td>100 KWD</td>
                                    <td>150 KWD</td>
                                    <td><a href="https://wa.me/966569487569?text=Hi%2C%20I%27d%20like%20to%20book%20a%20taxi%20from%20Kuwait%20to%20Khobar" target="_blank" rel="noopener noreferrer" className="table-btn">Book Khobar</a></td>
                                </tr>
                                <tr>
                                    <td><strong>Jubail</strong></td>
                                    <td>~320 km</td>
                                    <td>~3.5 Hours</td>
                                    <td>85 KWD</td>
                                    <td>130 KWD</td>
                                    <td><a href="https://wa.me/966569487569?text=Hi%2C%20I%27d%20like%20to%20book%20a%20taxi%20from%20Kuwait%20to%20Jubail" target="_blank" rel="noopener noreferrer" className="table-btn">Book Jubail</a></td>
                                </tr>
                                <tr>
                                    <td><strong>Al Ahsa (Hofuf)</strong></td>
                                    <td>~520 km</td>
                                    <td>~5.5 Hours</td>
                                    <td>120 KWD</td>
                                    <td>170 KWD</td>
                                    <td><a href="https://wa.me/966569487569?text=Hi%2C%20I%27d%20like%20to%20book%20a%20taxi%20from%20Kuwait%20to%20Al%20Ahsa" target="_blank" rel="noopener noreferrer" className="table-btn">Book Al Ahsa</a></td>
                                </tr>
                                <tr>
                                    <td><strong>Riyadh</strong></td>
                                    <td>~650 km</td>
                                    <td>~7.0 Hours</td>
                                    <td>150 KWD</td>
                                    <td>210 KWD</td>
                                    <td><a href="https://wa.me/966569487569?text=Hi%2C%20I%27d%20like%20to%20book%20a%20taxi%20from%20Kuwait%20to%20Riyadh" target="_blank" rel="noopener noreferrer" className="table-btn">Book Riyadh</a></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* BORDER CROSSING GUIDE */}
            <section className="page-section" style={{ backgroundColor: '#ffffff' }}>
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <h2 className="route-h2">Kuwait to Saudi Arabia Border Crossing Guide</h2>
                    <p className="route-p">
                        Crossing the international border by road is simple when you are prepared. The route travels southward from Kuwait City along Highway 40 to the <strong>Nuwaiseeb border post</strong>. After passing Kuwaiti exit control, you will enter the Saudi Arabian entry point at <strong>Khafji</strong>.
                    </p>

                    <h3 className="route-h3" style={{ marginTop: '30px' }}>Essential Border Checklists & Requirements</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', margin: '25px 0' }}>
                        <div style={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', padding: '24px', borderRadius: '8px' }}>
                            <h4 style={{ color: '#1f212b', fontFamily: 'Jotia, sans-serif', fontSize: '1.2rem', marginBottom: '16px', fontWeight: 'bold' }}>For GCC Citizens</h4>
                            <div className="checklist-item">
                                <span className="checklist-icon">✓</span>
                                <span className="checklist-text"><strong>National ID / Passport:</strong> Valid physical document.</span>
                            </div>
                            <div className="checklist-item">
                                <span className="checklist-icon">✓</span>
                                <span className="checklist-text"><strong>No Visa Required:</strong> Free passage across internal GCC borders.</span>
                            </div>
                        </div>

                        <div style={{ backgroundColor: '#fff', border: '1px solid #e5e5e5', padding: '24px', borderRadius: '8px' }}>
                            <h4 style={{ color: '#1f212b', fontFamily: 'Jotia, sans-serif', fontSize: '1.2rem', marginBottom: '16px', fontWeight: 'bold' }}>For Expats & Tourists</h4>
                            <div className="checklist-item">
                                <span className="checklist-icon">✓</span>
                                <span className="checklist-text"><strong>Passport:</strong> Must be valid for at least 6 months.</span>
                            </div>
                            <div className="checklist-item">
                                <span className="checklist-icon">✓</span>
                                <span className="checklist-text"><strong>Saudi Visa:</strong> Pre-approved eVisa or GCC resident visa page.</span>
                            </div>
                            <div className="checklist-item">
                                <span className="checklist-icon">✓</span>
                                <span className="checklist-text"><strong>Kuwait Exit:</strong> Civil ID showing valid residency status.</span>
                            </div>
                        </div>
                    </div>

                    <h3 className="route-h3" style={{ marginTop: '30px' }}>What to Expect During the Crossing</h3>
                    <ol style={{ paddingLeft: '20px', color: '#2c2e35', lineHeight: '1.7', fontFamily: 'Graphik, sans-serif', fontSize: '16px' }}>
                        <li style={{ marginBottom: '14px' }}>
                            <strong>Kuwait Exit Control (Nuwaiseeb):</strong> The driver will pull up to the passport control windows. You will present your passport/civil ID to immigration officers. You do not need to exit the vehicle unless requested for custom searches.
                        </li>
                        <li style={{ marginBottom: '14px' }}>
                            <strong>Customs Inspection:</strong> The car will pass through the customs verification gate. The driver will handle vehicle permit checks.
                        </li>
                        <li style={{ marginBottom: '14px' }}>
                            <strong>Saudi Entry Control (Khafji):</strong> You enter Saudi territory. Passports and visa stamps are processed. Non-GCC nationals may need to do quick fingerprint/biometric scans at the passenger terminal.
                        </li>
                        <li style={{ marginBottom: '14px' }}>
                            <strong>Insurance & Departure:</strong> The driver purchases the mandatory Saudi vehicle insurance. Once cleared, we continue the drive directly to your address in Dammam.
                        </li>
                    </ol>
                </div>
            </section>

            {/* FAQ SECTION */}
            <section className="page-section" style={{ backgroundColor: '#f9f9f9', borderTop: '1px solid #eeeeee' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <h2 className="route-h2" style={{ textAlign: 'center' }}>Frequently Asked Questions</h2>
                    <p className="route-p" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        Find answers to common questions regarding our Kuwait City to Dammam private car transfers.
                    </p>

                    <div className="faq-section">
                        {faqs.map((faq, index) => (
                            <details key={index} className="faq-item">
                                <summary>{faq.q}</summary>
                                <p>{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="page-section" style={{ backgroundColor: 'var(--primary-maroon)', color: '#ffffff', textAlign: 'center', padding: '70px 24px' }}>
                <div className="container" style={{ maxWidth: '750px' }}>
                    <h2 style={{ fontFamily: 'Jotia, Verdana, Geneva, sans-serif', fontSize: '2.5rem', marginBottom: '16px', color: '#ffffff', fontWeight: 'bold' }}>
                        Ready to Book Your Journey?
                    </h2>
                    <p style={{ fontSize: '1.15rem', color: '#f5f5f5', marginBottom: '35px', lineHeight: '1.6', fontFamily: 'Graphik, sans-serif' }}>
                        Don't stress about airports or local taxi availability. Message our friendly booking team on WhatsApp today to check vehicle availability, get a customized quote, and secure your premium ride.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', sm: 'flex-row', gap: '15px', justifyContent: 'center', alignItems: 'center' }}>
                        <a
                            href="https://wa.me/966569487569?text=Hi%2C%20I%27d%20like%20to%20book%20a%20taxi%20from%20Kuwait%20to%20Dammam"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cta-wa-btn"
                        >
                            💬 Chat on WhatsApp
                        </a>
                        <a
                            href="mailto:info@airporttraveltaxis.com"
                            className="cta-mail-btn"
                        >
                            Email Booking Team
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
