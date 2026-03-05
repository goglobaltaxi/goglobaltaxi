export default function CountryLayout({ children, params }) {
    const { country } = params;

    // Format the country name for display
    const titleStr = country?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    // Automatically block Israel from all country and nested city routes globally
    if (titleStr?.toLowerCase() === 'israel') {
        return (
            <div className="container" style={{ padding: '100px 20px', textAlign: 'center', minHeight: '60vh' }}>
                <h1 style={{ color: 'var(--primary-maroon)', fontSize: '2.5rem', marginBottom: '16px' }}>Service Not Available</h1>
                <p style={{ fontSize: '1.2rem', color: '#666' }}>We do not operate in this region.</p>
            </div>
        );
    }

    // Render normal country layout
    return <>{children}</>;
}
