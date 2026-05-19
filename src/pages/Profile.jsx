import React, { useEffect, useMemo, useState } from 'react';
import { FiUser, FiShoppingBag, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';

function getTokenPayload() {
  const token = localStorage.getItem('token');

  if (!token) return null;

  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

export default function Profile() {
  const navigate = useNavigate();

  const user = useMemo(() => getTokenPayload(), []);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/order/my-orders');
      setOrders(res.data.orders || []);
    } catch (error) {
      alert("Orderlarni olishda xato: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // logout backend xato bersa ham frontenddan chiqaramiz
    }

    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFF', fontFamily: 'sans-serif' }}>
      <Navbar />

      <main style={{ padding: '50px 80px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '320px 1fr',
            gap: '35px',
          }}
        >
          <aside
            style={{
              border: '1px solid #EBEBEB',
              borderRadius: '14px',
              padding: '28px',
              height: 'fit-content',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: '#000',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                }}
              >
                <FiUser />
              </div>

              <div>
                <h2 style={{ margin: 0 }}>Profile</h2>
                <p style={{ margin: '5px 0 0', color: '#777' }}>{user?.role || 'user'}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '12px', color: '#555' }}>
              <p><b>ID:</b> {user?.id || '—'}</p>
              <p><b>Email:</b> {user?.email || '—'}</p>
              <p><b>Role:</b> {user?.role || '—'}</p>
            </div>

            <button
              onClick={logout}
              style={{
                width: '100%',
                marginTop: '25px',
                padding: '14px',
                border: 'none',
                borderRadius: '8px',
                backgroundColor: '#ff4757',
                color: '#FFF',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <FiLogOut /> Logout
            </button>
          </aside>

          <section
            style={{
              border: '1px solid #EBEBEB',
              borderRadius: '14px',
              padding: '28px',
            }}
          >
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 0 }}>
              <FiShoppingBag /> Mening buyurtmalarim
            </h2>

            {loading ? (
              <p>Yuklanmoqda...</p>
            ) : orders.length === 0 ? (
              <div
                style={{
                  padding: '50px',
                  textAlign: 'center',
                  color: '#777',
                  backgroundColor: '#FAFAFA',
                  borderRadius: '12px',
                }}
              >
                Sizda hali buyurtmalar yo‘q.
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '15px' }}>
                {orders.map((order) => (
                  <div
                    key={order.id}
                    style={{
                      border: '1px solid #EBEBEB',
                      borderRadius: '12px',
                      padding: '18px',
                      display: 'grid',
                      gridTemplateColumns: '1fr auto',
                      gap: '20px',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <h3 style={{ margin: '0 0 8px' }}>
                        Order #{order.id.slice(0, 8)}
                      </h3>

                      <p style={{ margin: 0, color: '#777' }}>
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <b style={{ display: 'block', fontSize: '18px', marginBottom: '8px' }}>
                        {Number(order.totalPrice || 0).toLocaleString()} so'm
                      </b>

                      <span
                        style={{
                          backgroundColor:
                            order.status === 'delivered'
                              ? '#d4edda'
                              : order.status === 'cancelled'
                              ? '#f8d7da'
                              : '#fff3cd',
                          color:
                            order.status === 'delivered'
                              ? '#155724'
                              : order.status === 'cancelled'
                              ? '#721c24'
                              : '#856404',
                          padding: '6px 12px',
                          borderRadius: '20px',
                          fontSize: '13px',
                          fontWeight: 'bold',
                        }}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}