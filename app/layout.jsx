import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata = {
    metadataBase: new URL('https://goglobalride.com'), // Base URL for resolving canonical and og image links globally
    title: 'Global Ride | Taxi Service Worldwide',
    description: 'Book reliable taxi services, airport transfers, boarder crossings, and tourist spots around the globe.',
};

export default function RootLayout({ children }) {
    const orgSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "GlobalRide",
        "url": "https://goglobalride.com",
        "logo": "https://goglobalride.com/logo.png",
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+923080628195",
            "contactType": "customer service",
            "areaServed": "Worldwide",
            "availableLanguage": ["English"]
        }
    };

    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
                />
            </head>
            <body>
                <Header />
                <main>
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
