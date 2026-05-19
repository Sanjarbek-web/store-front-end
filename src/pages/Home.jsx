import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Banners from '../components/Banners'; 
import CategorySection from '../components/CategorySection';
import ProductsSection from '../components/ProductsSection';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#FFFFFF' }}>
      
      {/* Tepa menyu */}
      <Navbar />
      
      {/* Asosiy kontent oqimi */}
      <main style={{ flex: 1 }}>
        
        {/* 1. Katta iPhone Banneri */}
        <Hero />
        
        {/* 2. Kichik bannerlar (PS5, AirPods, Vision Pro, Macbook Air) */}
        <Banners /> 
        
        {/* 3. Ikonkali Kategoriyalar bo'limi */}
        <CategorySection />
        
        {/* 4. Mahsulotlar ro'yxati (Grid kartochkalar) */}
        <ProductsSection />
        
      </main>

      {/* Pastki qism */}
      <Footer />
      
    </div>
  );
}