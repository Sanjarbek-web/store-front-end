import React from 'react';

export default function Hero() {
  return (
    <section style={{
      backgroundColor: '#211C24', // Figmadagi to'q qora-binafsharang fon
      color: '#FFFFFF',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 80px',
      height: '630px',
      overflow: 'hidden',
      fontFamily: 'sans-serif'
    }}>
      {/* Chap tomondagi matnlar qismi */}
      <div style={{ maxWidth: '600px' }}>
        <p style={{ 
          color: 'rgba(255, 255, 255, 0.4)', 
          fontSize: '22px', 
          fontWeight: '600',
          margin: '0 0 15px 0' 
        }}>
          Pro.Beyond.
        </p>
        <h1 style={{ 
          fontSize: '96px', 
          fontWeight: '100', 
          lineHeight: '0.9',
          margin: '0 0 20px 0',
          letterSpacing: '-2px'
        }}>
          iPhone 14 <span style={{ fontWeight: '600' }}>Pro</span>
        </h1>
        <p style={{ 
          color: '#909090', 
          fontSize: '18px', 
          margin: '0 0 40px 0',
          lineHeight: '1.5' 
        }}>
          Created to change everything for the better. For everyone.
        </p>
        <button style={{
          background: 'transparent',
          color: '#FFFFFF',
          border: '2px solid #FFFFFF',
          padding: '16px 56px',
          borderRadius: '6px',
          fontSize: '16px',
          fontWeight: '500',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseOver={(e) => { e.target.style.background = '#FFF'; e.target.style.color = '#000'; }}
        onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#FFF'; }}
        >
          Shop Now
        </button>
      </div>

      {/* O'ng tomondagi rasm qismi */}
      <div style={{ height: '100%', display: 'flex', alignItems: 'flex-end' }}>
        {/* Figma dizaynidagi iPhone rasmi o'rniga vaqtinchalik sifatli rasm qo'yamiz */}
        <img 
          src="https://images.unsplash.com/photo-1678652197831-2d180705cd2c?q=80&w=600&auto=format&fit=crop" 
          alt="iPhone 14 Pro" 
          style={{ 
            height: '95%', 
            objectFit: 'contain',
            transform: 'translateX(30px)' // Rasmni Figma'dagidek chekkaga taqaymiz
          }}
        />
      </div>
    </section>
  );
}