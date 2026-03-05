"use client";

import { useState } from 'react';

export default function BookingWidget({ prefilledPickup = '', prefilledDropoff = '' }) {
    const [pickup, setPickup] = useState(prefilledPickup);
    const [dropoff, setDropoff] = useState(prefilledDropoff);
    const [date, setDate] = useState('');
    const [passengers, setPassengers] = useState('1 Passenger');

    const handleQuote = () => {
        const text = `Hi, I'd like to get a quote for a ride:\n*Pick-up:* ${pickup}\n*Drop-off:* ${dropoff}\n*Date:* ${date}\n*Passengers:* ${passengers}`;
        const url = `https://wa.me/923080628195?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    return (
        <div style={{
            backgroundColor: '#fff',
            borderRadius: '8px',
            padding: '30px',
            width: '100%',
            maxWidth: '1000px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            margin: '0 auto',
            textAlign: 'left'
        }}>
            <div style={{ display: 'flex', gap: '20px', borderBottom: '1px solid #e5e5e5', paddingBottom: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
                <button style={{ background: 'none', border: 'none', fontSize: '16px', fontWeight: 'bold', color: 'var(--primary-maroon)', cursor: 'pointer', borderBottom: '3px solid var(--primary-maroon)', paddingBottom: '13px', marginBottom: '-16px' }}>
                    Book a Ride
                </button>
                <button style={{ background: 'none', border: 'none', fontSize: '16px', fontWeight: '500', color: '#666', cursor: 'pointer' }}>
                    Manage Booking
                </button>
                <button style={{ background: 'none', border: 'none', fontSize: '16px', fontWeight: '500', color: '#666', cursor: 'pointer' }}>
                    Flight Status
                </button>
            </div>

            <form style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', alignItems: 'end' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#555', textTransform: 'uppercase' }}>Pick-up Location</label>
                    <input
                        type="text"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        placeholder="Airport, Port, Station, City or Hotel"
                        style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px', outline: 'none' }}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#555', textTransform: 'uppercase' }}>Drop-off Location</label>
                    <input
                        type="text"
                        value={dropoff}
                        onChange={(e) => setDropoff(e.target.value)}
                        placeholder="Destination address or Hotel"
                        style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px', outline: 'none' }}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#555', textTransform: 'uppercase' }}>Pick-up Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px', outline: 'none', color: '#555' }}
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 600, color: '#555', textTransform: 'uppercase' }}>Passengers</label>
                    <select
                        value={passengers}
                        onChange={(e) => setPassengers(e.target.value)}
                        style={{ padding: '14px', border: '1px solid #ccc', borderRadius: '4px', fontSize: '16px', outline: 'none', background: '#fff' }}
                    >
                        <option>1 Passenger</option>
                        <option>2 Passengers</option>
                        <option>3 - 4 Passengers</option>
                        <option>5+ Passengers</option>
                        <option>Minibus</option>
                        <option>Coach</option>
                    </select>
                </div>

                <button type="button" onClick={handleQuote} className="btn-primary" style={{ padding: '16px 20px', fontSize: '16px', textTransform: 'uppercase', height: '52px', fontWeight: 'bold' }}>
                    Get Custom Quote
                </button>
            </form>
        </div>
    );
}
