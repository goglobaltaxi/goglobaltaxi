export default function Loading() {
    return (
        <div style={{ padding: '80px 24px', minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#f9f9f9' }}>
            {/* SEO Ready Shimmer Skeleton */}
            <div style={{ width: '80%', maxWidth: '800px', height: '60px', borderRadius: '8px', background: 'linear-gradient(90deg, #ececec 0%, #f4f4f4 50%, #ececec 100%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', marginBottom: '20px' }}></div>
            <div style={{ width: '60%', maxWidth: '600px', height: '30px', borderRadius: '8px', background: 'linear-gradient(90deg, #ececec 0%, #f4f4f4 50%, #ececec 100%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', marginBottom: '60px' }}></div>

            {/* Grid Skeleton */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px', width: '100%', maxWidth: '1200px' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div key={i} style={{ height: '220px', borderRadius: '12px', background: 'linear-gradient(90deg, #ececec 0%, #f4f4f4 50%, #ececec 100%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', animationDelay: `${i * 0.1}s` }}></div>
                ))}
            </div>

            <style>{`
                @keyframes shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }
            `}</style>
        </div>
    );
}
