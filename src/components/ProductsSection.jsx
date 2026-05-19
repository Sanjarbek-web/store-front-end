import React, { useState, useEffect } from 'react';
import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const API_URL = 'http://localhost:4000';

function getImageUrl(image) {
  if (!image) return 'https://via.placeholder.com/300x300?text=No+Image';
  if (image.startsWith('http')) return image;
  return `${API_URL}${image}`;
}

export default function ProductsSection() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/product/all');
        setProducts(res.data.products || []);
      } catch (error) {
        console.error('Mahsulotlarni olishda xato:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section style={{ padding: '80px 50px', backgroundColor: '#FFFFFF', fontFamily: 'sans-serif' }}>
      <div
        style={{
          display: 'flex',
          gap: '40px',
          marginBottom: '40px',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h3
          style={{
            fontSize: '18px',
            fontWeight: '500',
            cursor: 'pointer',
            borderBottom: '2px solid #000',
            paddingBottom: '5px',
            margin: 0,
          }}
        >
          New Arrivals
        </h3>

        <Link
          to="/products"
          style={{
            color: '#000',
            textDecoration: 'none',
            fontWeight: '600',
          }}
        >
          View all products
        </Link>
      </div>

      {products.length === 0 ? (
        <p style={{ color: '#777' }}>Mahsulotlar hali mavjud emas.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
          {products.slice(0, 8).map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div
                style={{
                  backgroundColor: '#F6F6F6',
                  borderRadius: '10px',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  position: 'relative',
                  height: '100%',
                }}
              >
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Sevimlilarga qo'shildi!");
                  }}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    color: '#999',
                    cursor: 'pointer',
                    fontSize: '22px',
                    zIndex: 10,
                  }}
                >
                  <FiHeart />
                </div>

                <img
                  src={getImageUrl(product.image)}
                  alt={product.name}
                  style={{
                    height: '160px',
                    width: '180px',
                    objectFit: 'contain',
                    margin: '30px 0 20px 0',
                  }}
                />

                <h4
                  style={{
                    fontSize: '15px',
                    fontWeight: '500',
                    textAlign: 'center',
                    margin: '0 0 15px 0',
                    height: '40px',
                    overflow: 'hidden',
                  }}
                >
                  {product.name}
                </h4>

                <p style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 20px 0' }}>
                  {Number(product.price).toLocaleString()} so'm
                </p>

                <button
                  style={{
                    width: '100%',
                    padding: '14px',
                    backgroundColor: '#000',
                    color: '#FFF',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  View Details
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}