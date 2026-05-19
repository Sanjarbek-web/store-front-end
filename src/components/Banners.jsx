import React from 'react';

export default function Banners() {
  return (
    <section style={{ display: 'flex', width: '100%', height: '600px', fontFamily: 'sans-serif' }}>
      
      {/* CHAP KOLONNA (Playstation va ikkita kichkina kvadrat) */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        
        {/* Tepadagi Playstation 5 */}
        <div style={{ 
          flex: 1, 
          backgroundColor: '#FFFFFF', 
          display: 'flex', 
          alignItems: 'center', 
          padding: '0 40px',
          borderRight: '1px solid #EBEBEB',
          borderBottom: '1px solid #EBEBEB'
        }}>
          <img src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=300&auto=format&fit=crop" alt="PS5" style={{ height: '200px', marginRight: '30px', objectFit: 'contain' }} />
          <div>
            <h2 style={{ fontSize: '48px', margin: '0 0 10px 0', fontWeight: '500' }}>Playstation 5</h2>
            <p style={{ color: '#909090', fontSize: '14px', lineHeight: '1.6' }}>
              Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.
            </p>
          </div>
        </div>

        {/* Pastdagi ikkita kvadrat (AirPods va Vision Pro) */}
        <div style={{ flex: 1, display: 'flex' }}>
          
          {/* AirPods Max */}
          <div style={{ 
            flex: 1, 
            backgroundColor: '#EDEDED', 
            display: 'flex', 
            alignItems: 'center', 
            padding: '20px',
            borderRight: '1px solid #EBEBEB'
          }}>
            <img src="https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=200&auto=format&fit=crop" alt="AirPods Max" style={{ width: '100px', objectFit: 'contain', marginRight: '20px' }} />
            <div>
              <h3 style={{ fontSize: '28px', margin: '0 0 10px 0', fontWeight: '300' }}>Apple <br/><b>AirPods</b> <br/><b>Max</b></h3>
              <p style={{ color: '#909090', fontSize: '12px' }}>Computational audio. Listen, it's powerful</p>
            </div>
          </div>

          {/* Apple Vision Pro */}
          <div style={{ 
            flex: 1, 
            backgroundColor: '#353535', 
            color: '#FFFFFF',
            display: 'flex', 
            alignItems: 'center', 
            padding: '20px' 
          }}>
            <img src="https://images.unsplash.com/photo-1707010433246-88544d6da21b?q=80&w=200&auto=format&fit=crop" alt="Vision Pro" style={{ width: '120px', objectFit: 'contain', marginRight: '20px', mixBlendMode: 'lighten' }} />
            <div>
              <h3 style={{ fontSize: '28px', margin: '0 0 10px 0', fontWeight: '300' }}>Apple <br/><b>Vision Pro</b></h3>
              <p style={{ color: '#A1A1AA', fontSize: '12px' }}>An immersive way to experience entertainment</p>
            </div>
          </div>

        </div>
      </div>

      {/* O'NG KOLONNA (Macbook Air) */}
      <div style={{ 
        flex: 1, 
        backgroundColor: '#EDEDED', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '0 60px' 
      }}>
        <div style={{ maxWidth: '300px' }}>
          <h2 style={{ fontSize: '56px', margin: '0 0 15px 0', fontWeight: '100' }}>
            Macbook <br/><b>Air</b>
          </h2>
          <p style={{ color: '#909090', fontSize: '14px', lineHeight: '1.6', marginBottom: '30px' }}>
            The new 15-inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.
          </p>
          <button style={{
            background: 'transparent',
            color: '#000',
            border: '1px solid #000',
            padding: '12px 40px',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => { e.target.style.background = '#000'; e.target.style.color = '#FFF'; }}
          onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#000'; }}
          >
            Shop Now
          </button>
        </div>
        <img src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=400&auto=format&fit=crop" alt="Macbook Air" style={{ width: '300px', objectFit: 'contain' }} />
      </div>

    </section>
  );
}