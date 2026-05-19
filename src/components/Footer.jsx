import React from 'react';
import { FiTwitter, FiFacebook, FiInstagram } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: '#000000', 
      color: '#FFFFFF', 
      padding: '60px 50px 30px 50px',
      fontFamily: 'sans-serif'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '40px' }}>
        
        {/* Chap qism: Logo va matn */}
        <div style={{ maxWidth: '300px' }}>
          <h2 style={{ margin: '0 0 15px 0', fontSize: '24px', fontWeight: '900', letterSpacing: '-1px' }}>cyber</h2>
          <p style={{ color: '#A1A1AA', fontSize: '14px', lineHeight: '1.6' }}>
            We are a residential interior design firm located in Portland. Our boutique-studio offers more than
          </p>
        </div>

        {/* O'rta qism: Xizmatlar */}
        <div>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Services</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#A1A1AA', fontSize: '14px', lineHeight: '2.5' }}>
            <li>Bonus program</li>
            <li>Gift cards</li>
            <li>Credit and payment</li>
            <li>Service contracts</li>
            <li>Non-cash account</li>
            <li>Payment</li>
          </ul>
        </div>

        {/* O'ng qism: Yordam */}
        <div>
          <h3 style={{ fontSize: '16px', marginBottom: '20px' }}>Assistance to the buyer</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#A1A1AA', fontSize: '14px', lineHeight: '2.5' }}>
            <li>Find an order</li>
            <li>Terms of delivery</li>
            <li>Exchange and return of goods</li>
            <li>Guarantee</li>
            <li>Frequently asked questions</li>
            <li>Terms of use of the site</li>
          </ul>
        </div>
      </div>

      {/* Ijtimoiy tarmoqlar */}
      <div style={{ display: 'flex', gap: '20px', color: '#FFFFFF', fontSize: '20px' }}>
        <FiTwitter style={{ cursor: 'pointer' }} />
        <FiFacebook style={{ cursor: 'pointer' }} />
        <FiInstagram style={{ cursor: 'pointer' }} />
      </div>
    </footer>
  );
}