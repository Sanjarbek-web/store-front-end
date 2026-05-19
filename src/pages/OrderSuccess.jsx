import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiShoppingBag, FiHome } from 'react-icons/fi';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function OrderSuccess() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', fontFamily: 'sans-serif' }}>
      <Navbar />

      <main
        style={{
          minHeight: '65vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '60px 20px',
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            width: '100%',
            textAlign: 'center',
            backgroundColor: '#FAFAFA',
            borderRadius: '18px',
            padding: '50px 35px',
            border: '1px solid #EBEBEB',
          }}
        >
          <FiCheckCircle size={80} color="#28a745" />

          <h1 style={{ fontSize: '32px', margin: '25px 0 10px' }}>
            Buyurtma qabul qilindi!
          </h1>

          <p style={{ color: '#777', lineHeight: '1.7', marginBottom: '35px' }}>
            Xaridingiz muvaffaqiyatli rasmiylashtirildi. Buyurtmalar tarixini profilingizdan ko‘rishingiz mumkin.
          </p>

          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <Link
              to="/profile"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 20px',
                backgroundColor: '#000',
                color: '#FFF',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold',
              }}
            >
              <FiShoppingBag /> Buyurtmalarim
            </Link>

            <Link
              to="/home"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 20px',
                backgroundColor: '#FFF',
                color: '#000',
                border: '1px solid #000',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold',
              }}
            >
              <FiHome /> Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}