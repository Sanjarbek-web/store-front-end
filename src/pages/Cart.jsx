import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';

const API_URL = 'http://localhost:4000';

function getImageUrl(image) {
  if (!image) return 'https://via.placeholder.com/120x120?text=No+Image';
  if (image.startsWith('http')) return image;
  return `${API_URL}${image}`;
}

export default function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart/my-cart');
      setCart(res.data.cart || []);
    } catch (error) {
      alert("Savatchani olishda xato: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = item.Product || item.product;
      return sum + Number(product?.price || 0) * Number(item.quantity || 1);
    }, 0);
  }, [cart]);

  const estimatedTax = Math.round(subtotal * 0.02);
  const estimatedShipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + estimatedTax + estimatedShipping;

  const updateQuantity = async (item, nextQuantity) => {
    if (nextQuantity < 1) return;

    try {
      await api.put(`/cart/update/${item.id}`, {
        quantity: nextQuantity,
      });

      setCart((prev) =>
        prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: nextQuantity } : cartItem
        )
      );
    } catch (error) {
      alert("Quantity o'zgarmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const removeItem = async (id) => {
    if (!window.confirm("Bu mahsulotni savatchadan o'chirasizmi?")) return;

    try {
      await api.delete(`/cart/remove/${id}`);
      setCart((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      alert("O'chirishda xato: " + (error.response?.data?.message || error.message));
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ padding: '100px', textAlign: 'center', fontSize: '24px' }}>
          Yuklanmoqda...
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff', fontFamily: 'sans-serif' }}>
      <Navbar />

      <main style={{ padding: '60px 80px' }}>
        <h1 style={{ fontSize: '28px', marginBottom: '35px' }}>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '90px 20px',
              backgroundColor: '#FAFAFA',
              borderRadius: '16px',
            }}
          >
            <FiShoppingBag size={70} color="#999" />
            <h2>Savatchangiz bo‘sh</h2>
            <p style={{ color: '#777' }}>Mahsulot qo‘shish uchun catalog sahifasiga o‘ting.</p>

            <Link
              to="/products"
              style={{
                display: 'inline-block',
                marginTop: '20px',
                backgroundColor: '#000',
                color: '#fff',
                padding: '14px 24px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 'bold',
              }}
            >
              Products
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.8fr', gap: '40px' }}>
            <section>
              {cart.map((item) => {
                const product = item.Product || item.product;
                const itemTotal = Number(product?.price || 0) * Number(item.quantity || 1);

                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '100px 1fr auto auto',
                      gap: '20px',
                      alignItems: 'center',
                      padding: '22px 0',
                      borderBottom: '1px solid #EBEBEB',
                    }}
                  >
                    <img
                      src={getImageUrl(product?.image)}
                      alt={product?.name}
                      style={{
                        width: '90px',
                        height: '90px',
                        objectFit: 'contain',
                        backgroundColor: '#F6F6F6',
                        borderRadius: '10px',
                      }}
                    />

                    <div>
                      <h3 style={{ margin: '0 0 8px', fontSize: '17px' }}>
                        {product?.name || 'Mahsulot'}
                      </h3>
                      <p style={{ margin: 0, color: '#777', fontSize: '14px' }}>
                        #{item.id.slice(0, 8)}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button
                        onClick={() => updateQuantity(item, item.quantity - 1)}
                        style={{
                          width: '32px',
                          height: '32px',
                          border: '1px solid #DDD',
                          background: '#FFF',
                          borderRadius: '6px',
                          cursor: 'pointer',
                        }}
                      >
                        <FiMinus />
                      </button>

                      <b>{item.quantity}</b>

                      <button
                        onClick={() => updateQuantity(item, item.quantity + 1)}
                        style={{
                          width: '32px',
                          height: '32px',
                          border: '1px solid #DDD',
                          background: '#FFF',
                          borderRadius: '6px',
                          cursor: 'pointer',
                        }}
                      >
                        <FiPlus />
                      </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                      <b style={{ fontSize: '18px' }}>{itemTotal.toLocaleString()} so'm</b>

                      <button
                        onClick={() => removeItem(item.id)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          cursor: 'pointer',
                          color: '#ff4757',
                          fontSize: '20px',
                        }}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>

            <aside
              style={{
                border: '1px solid #EBEBEB',
                borderRadius: '14px',
                padding: '28px',
                height: 'fit-content',
              }}
            >
              <h2 style={{ fontSize: '22px', marginTop: 0 }}>Order Summary</h2>

              <div style={{ margin: '25px 0' }}>
                <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px' }}>
                  Discount code / Promo code
                </label>
                <input
                  placeholder="Code"
                  style={{
                    width: '100%',
                    padding: '13px',
                    borderRadius: '8px',
                    border: '1px solid #DDD',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gap: '16px', fontSize: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <b>{subtotal.toLocaleString()} so'm</b>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#777' }}>
                  <span>Estimated Tax</span>
                  <b>{estimatedTax.toLocaleString()} so'm</b>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#777' }}>
                  <span>Estimated shipping</span>
                  <b>{estimatedShipping.toLocaleString()} so'm</b>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '20px',
                    borderTop: '1px solid #EBEBEB',
                    paddingTop: '18px',
                  }}
                >
                  <span>Total</span>
                  <b>{total.toLocaleString()} so'm</b>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                style={{
                  width: '100%',
                  marginTop: '28px',
                  padding: '16px',
                  backgroundColor: '#000',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Checkout
              </button>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}