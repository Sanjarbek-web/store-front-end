import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  FiHeart,
  FiSmartphone,
  FiBox,
  FiShoppingCart,
  FiArrowLeft,
} from 'react-icons/fi';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';

const API_URL = 'http://localhost:4000';

function getImageUrl(image) {
  if (!image) return 'https://via.placeholder.com/400x400?text=No+Image';
  if (image.startsWith('http')) return image;
  return `${API_URL}${image}`;
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/product/${id}`);
      setProduct(res.data.product);
    } catch (error) {
      console.error('Mahsulotni olishda xato:', error);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      setAdding(true);

      await api.post('/cart/add', {
        productId: id,
        quantity: 1,
      });

      alert("Mahsulot savatchaga qo'shildi!");
      navigate('/cart');
    } catch (error) {
      const status = error.response?.status;
      const message = error.response?.data?.message || "Savatchaga qo'shib bo'lmadi";

      if (status === 401 || status === 403) {
        alert('Iltimos, avval login qiling.');
        navigate('/');
        return;
      }

      alert('Xato: ' + message);
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ textAlign: 'center', padding: '120px', fontSize: '24px' }}>
          Yuklanmoqda...
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <Navbar />
        <div style={{ textAlign: 'center', padding: '120px' }}>
          <h2>Mahsulot topilmadi</h2>
          <Link to="/products" style={{ color: '#000', fontWeight: 'bold' }}>
            Products sahifasiga qaytish
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const price = Number(product.price || 0);
  const oldPrice = product.oldPrice ? Number(product.oldPrice) : null;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', fontFamily: 'sans-serif' }}>
      <Navbar />

      <main style={{ padding: '40px 80px' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '30px',
            fontSize: '15px',
            color: '#777',
          }}
        >
          <FiArrowLeft /> Orqaga
        </button>

        <div style={{ color: '#A1A1AA', fontSize: '14px', marginBottom: '35px' }}>
          Home / Products / <span style={{ color: '#000' }}>{product.name}</span>
        </div>

        <section
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '70px',
            alignItems: 'center',
            marginBottom: '70px',
          }}
        >
          <div
            style={{
              backgroundColor: '#F6F6F6',
              borderRadius: '18px',
              padding: '50px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '500px',
            }}
          >
            <img
              src={getImageUrl(product.image)}
              alt={product.name}
              style={{
                width: '100%',
                maxWidth: '420px',
                height: '420px',
                objectFit: 'contain',
              }}
            />
          </div>

          <div>
            <h1
              style={{
                fontSize: '42px',
                margin: '0 0 15px 0',
                letterSpacing: '-1px',
              }}
            >
              {product.name}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
              <h2 style={{ fontSize: '34px', margin: 0 }}>
                {price.toLocaleString()} so'm
              </h2>

              {oldPrice && (
                <span
                  style={{
                    fontSize: '20px',
                    color: '#999',
                    textDecoration: 'line-through',
                  }}
                >
                  {oldPrice.toLocaleString()} so'm
                </span>
              )}
            </div>

            <p style={{ color: '#777', lineHeight: '1.8', marginBottom: '30px' }}>
              {product.description || "Bu mahsulot haqida ma'lumot hali qo'shilmagan."}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '15px',
                marginBottom: '35px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                  backgroundColor: '#F6F6F6',
                  padding: '16px',
                  borderRadius: '10px',
                }}
              >
                <FiSmartphone size={24} color="#888" />
                <div>
                  <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>Kategoriya</p>
                  <p style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>
                    {product.Category?.name || 'Nomaʼlum'}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                  backgroundColor: '#F6F6F6',
                  padding: '16px',
                  borderRadius: '10px',
                }}
              >
                <FiBox size={24} color="#888" />
                <div>
                  <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>Omborda</p>
                  <p style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>
                    {product.stock || 0} dona
                  </p>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: '#F6F6F6',
                  padding: '16px',
                  borderRadius: '10px',
                }}
              >
                <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>Brand</p>
                <p style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>
                  {product.brand || 'Brand yo‘q'}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: '#F6F6F6',
                  padding: '16px',
                  borderRadius: '10px',
                }}
              >
                <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>Memory / Color</p>
                <p style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>
                  {product.memory || '—'} / {product.color || '—'}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '18px' }}>
              <button
                onClick={() => alert("Wishlist backendda yo'q. Hozircha demo holatda.")}
                style={{
                  flex: 1,
                  padding: '16px',
                  backgroundColor: '#FFF',
                  border: '1px solid #000',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <FiHeart size={20} /> Wishlist
              </button>

              <button
                onClick={handleAddToCart}
                disabled={adding || Number(product.stock || 0) <= 0}
                style={{
                  flex: 1,
                  padding: '16px',
                  backgroundColor: Number(product.stock || 0) <= 0 ? '#777' : '#000',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: Number(product.stock || 0) <= 0 ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <FiShoppingCart size={20} />
                {adding ? "Qo'shilmoqda..." : Number(product.stock || 0) <= 0 ? 'Omborda yo‘q' : "Savatchaga qo'shish"}
              </button>
            </div>
          </div>
        </section>

        <section style={{ borderTop: '1px solid #EBEBEB', paddingTop: '45px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Mahsulot haqida</h2>
          <p
            style={{
              color: '#777',
              lineHeight: '1.9',
              maxWidth: '900px',
              whiteSpace: 'pre-wrap',
            }}
          >
            {product.description || "Bu mahsulot haqida qo'shimcha ma'lumot yo'q."}
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}