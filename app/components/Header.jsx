'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header style={{
            backgroundColor: '#fff',
            borderBottom: '1px solid var(--border-color)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 24px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
                    <Link href="/" className="logo" style={{
                        fontFamily: 'Jotia, Verdana, Geneva, sans-serif',
                        fontSize: '32px',
                        fontWeight: '100',
                        color: 'var(--primary-maroon)',
                        textDecoration: 'none',
                        letterSpacing: '1px'
                    }}>
                        Global<span style={{ color: 'var(--accent-gold)' }}>Ride</span>
                    </Link>

                    <nav className="desktop-nav" style={{ gap: '30px' }}>
                        <Link href="/" style={{ color: '#1f212b', fontWeight: 500, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Book
                        </Link>
                        <Link href="/about/" style={{ color: '#1f212b', fontWeight: 500, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            About Us
                        </Link>
                        <Link href="/contact/" style={{ color: '#1f212b', fontWeight: 500, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Contact Us
                        </Link>
                        <Link href="/services/" style={{ color: '#1f212b', fontWeight: 500, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            Services
                        </Link>
                    </nav>
                </div>

                <div className="desktop-actions" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-maroon)', fontSize: '14px', fontWeight: 500 }}>
                        <span>ENG</span> | <span>USD</span>
                    </div>
                    <Link href="/contact/" className="btn-primary" style={{ padding: '10px 24px', fontSize: '14px', textTransform: 'uppercase', fontWeight: 600 }}>
                        Log in / Sign up
                    </Link>
                </div>

                <button className="hamburger-btn" onClick={() => setMenuOpen(true)}>
                    ☰
                </button>
            </div>

            {/* Mobile Nav Overlay & Menu */}
            <div className={`mobile-nav-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}></div>
            <div className={`mobile-nav-menu ${menuOpen ? 'open' : ''}`}>
                <button className="mobile-nav-close" onClick={() => setMenuOpen(false)}>✕</button>
                <Link href="/" onClick={() => setMenuOpen(false)}>Book Transfer</Link>
                <Link href="/about/" onClick={() => setMenuOpen(false)}>About Us</Link>
                <Link href="/corporate/" onClick={() => setMenuOpen(false)}>Corporate Travel</Link>
                <Link href="/fleet/" onClick={() => setMenuOpen(false)}>Our Fleet</Link>
                <Link href="/destinations/" onClick={() => setMenuOpen(false)}>Global Destinations</Link>
                <Link href="/services/" onClick={() => setMenuOpen(false)}>Services</Link>
                <Link href="/contact/" onClick={() => setMenuOpen(false)}>Contact Us</Link>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ color: 'var(--primary-maroon)', fontWeight: 'bold' }}>ENG | USD</div>
                    <Link href="/contact/" className="btn-primary" style={{ textAlign: 'center', width: '100%', padding: '12px' }} onClick={() => setMenuOpen(false)}>
                        Log in / Sign up
                    </Link>
                </div>
            </div>

            {/* Top secondary bar (like Qatar Airways Privilege Club banner area) */}
            <div style={{ backgroundColor: 'var(--primary-maroon)', color: '#fff', textAlign: 'center', padding: '8px 24px', fontSize: '14px', fontWeight: '300', letterSpacing: '0.5px' }}>
                <span style={{ color: 'var(--accent-gold)' }}>Exclusive Offer:</span> Join now and earn double miles on your first intercity ride. <Link href="/contact/" style={{ textDecoration: 'underline', color: '#fff', marginLeft: '5px' }}>Learn more</Link>
            </div>
        </header>
    );
}
