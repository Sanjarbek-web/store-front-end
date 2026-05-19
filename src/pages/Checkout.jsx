import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiTruck, FiCreditCard, FiPlus, FiTrash2 } from 'react-icons/fi';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';

const API_URL = 'http://localhost:4000';

function getImageUrl(image) {
  if (!image) return 'https://via.placeholder.com/80x80?text=No+Image';
  if (image.startsWith('http')) return image;
  return `${API_URL}${image}`;
}

export default function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [shippings, setShippings] = useState([]);

  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [selectedShippingId, setSelectedShippingId] = useState('');

  const [newAddress, setNewAddress] = useState({
    region: '',
    city: '',
    street: '',
    phone: '',
  });

  const [loading, setLoading] = useState(true);
  const [creatingOrder, setCreatingOrder] = useState(false);

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = item.Product || item.product;
      return sum + Number(product?.price || 0) * Number(item.quantity || 1);
    }, 0);
  }, [cart]);

  const selectedShipping = shippings.find((item) => item.id === selectedShippingId);
  const shippingPrice = Number(selectedShipping?.price || 0);
  const total = subtotal + shippingPrice;

  useEffect(() => {
    fetchCheckoutData();
  }, []);

  const fetchCheckoutData = async () => {
    try {
      const [cartRes, addressRes, shippingRes] = await Promise.all([
        api.get('/cart/my-cart'),
        api.get('/address/my-addresses'),
        api.get('/shipping/all'),
      ]);

      const cartData = cartRes.data.cart || [];
      const addressData = addressRes.data.addresses || [];
      const shippingData = shippingRes.data.shippings || [];

      setCart(cartData);
      setAddresses(addressData);
      setShippings(shippingData);

      if (addressData.length > 0) setSelectedAddressId(addressData[0].id);
      if (shippingData.length > 0) setSelectedShippingId(shippingData[0].id);
    } catch (error) {
      alert("Checkout ma'lumotlarini olishda xato: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post('/address/add', newAddress);

      const createdAddress = res.data.address;
      setAddresses((prev) => [...prev, createdAddress]);
      setSelectedAddressId(createdAddress.id);

      setNewAddress({
        region: '',
        city: '',
        street: '',
        phone: '',
      });

      alert("Manzil qo'shildi!");
    } catch (error) {
      alert("Manzil qo'shilmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm("Manzilni o'chirasizmi?")) return;

    try {
      await api.delete(`/address/delete/${id}`);

      const nextAddresses = addresses.filter((item) => item.id !== id);
      setAddresses(nextAddresses);

      if (selectedAddressId === id) {
        setSelectedAddressId(nextAddresses[0]?.id || '');
      }
    } catch (error) {
      alert("Manzil o'chmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const handleCreateOrder = async () => {
    if (cart.length === 0) {
      alert("Savatchangiz bo'sh!");
      navigate('/products');
      return;
    }

    if (!selectedAddressId) {
      alert('Manzil tanlang yoki yangi manzil qo‘shing.');
      return;
    }

    if (!selectedShippingId) {
      alert('Yetkazib berish usulini tanlang.');
      return;
    }

    try {
      setCreatingOrder(true);

      await api.post('/order/create', {
        addressId: selectedAddressId,
        shippingMethodId: selectedShippingId,
      });

      navigate('/order-success');
    } catch (error) {
      alert("Order yaratilmadi: " + (error.response?.data?.message || error.message));
    } finally {
      setCreatingOrder(false);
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

      <main style={{ padding: '50px 80px' }}>
        <h1 style={{ fontSize: '30px', marginBottom: '35px' }}>Checkout</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px' }}>
          <section style={{ display: 'grid', gap: '30px' }}>
            <div
              style={{
                border: '1px solid #EBEBEB',
                borderRadius: '14px',
                padding: '25px',
              }}
            >
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 0 }}>
                <FiMapPin /> Address
              </h2>

              {addresses.length === 0 ? (
                <p style={{ color: '#777' }}>Hali manzil yo‘q. Pastdan yangi manzil qo‘shing.</p>
              ) : (
                <div style={{ display: 'grid', gap: '12px', marginBottom: '25px' }}>
                  {addresses.map((address) => (
                    <label
                      key={address.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '16px',
                        borderRadius: '10px',
                        border:
                          selectedAddressId === address.id
                            ? '2px solid #000'
                            : '1px solid #DDD',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        checked={selectedAddressId === address.id}
                        onChange={() => setSelectedAddressId(address.id)}
                      />

                      <div style={{ flex: 1 }}>
                        <b>{address.region}, {address.city}</b>
                        <p style={{ margin: '5px 0 0', color: '#777' }}>
                          {address.street} {address.phone ? ` | ${address.phone}` : ''}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDeleteAddress(address.id);
                        }}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          cursor: 'pointer',
                          color: '#ff4757',
                          fontSize: '18px',
                        }}
                      >
                        <FiTrash2 />
                      </button>
                    </label>
                  ))}
                </div>
              )}

              <form
                onSubmit={handleAddAddress}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  backgroundColor: '#FAFAFA',
                  padding: '18px',
                  borderRadius: '12px',
                }}
              >
                <input
                  required
                  placeholder="Region"
                  value={newAddress.region}
                  onChange={(e) => setNewAddress({ ...newAddress, region: e.target.value })}
                  style={{ padding: '12px', border: '1px solid #DDD', borderRadius: '8px' }}
                />

                <input
                  required
                  placeholder="City"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                  style={{ padding: '12px', border: '1px solid #DDD', borderRadius: '8px' }}
                />

                <input
                  required
                  placeholder="Street"
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  style={{ padding: '12px', border: '1px solid #DDD', borderRadius: '8px' }}
                />

                <input
                  placeholder="Phone"
                  value={newAddress.phone}
                  onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                  style={{ padding: '12px', border: '1px solid #DDD', borderRadius: '8px' }}
                />

                <button
                  type="submit"
                  style={{
                    gridColumn: '1 / 3',
                    padding: '13px',
                    backgroundColor: '#000',
                    color: '#FFF',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <FiPlus /> Add new address
                </button>
              </form>
            </div>

            <div
              style={{
                border: '1px solid #EBEBEB',
                borderRadius: '14px',
                padding: '25px',
              }}
            >
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 0 }}>
                <FiTruck /> Shipping Method
              </h2>

              {shippings.length === 0 ? (
                <p style={{ color: '#777' }}>
                  Shipping method yo‘q. Admin paneldan shipping qo‘shing.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: '12px' }}>
                  {shippings.map((shipping) => (
                    <label
                      key={shipping.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        padding: '16px',
                        borderRadius: '10px',
                        border:
                          selectedShippingId === shipping.id
                            ? '2px solid #000'
                            : '1px solid #DDD',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        checked={selectedShippingId === shipping.id}
                        onChange={() => setSelectedShippingId(shipping.id)}
                      />

                      <div style={{ flex: 1 }}>
                        <b>{shipping.name}</b>
                        <p style={{ margin: '5px 0 0', color: '#777' }}>
                          {shipping.description || shipping.estimatedDays || 'Delivery'}
                        </p>
                      </div>

                      <b>{Number(shipping.price || 0).toLocaleString()} so'm</b>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div
              style={{
                border: '1px solid #EBEBEB',
                borderRadius: '14px',
                padding: '25px',
              }}
            >
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 0 }}>
                <FiCreditCard /> Payment
              </h2>

              <p style={{ color: '#777', marginBottom: 0 }}>
                Hozircha payment demo holatda. Buyurtma <b>pending</b> statusda yaratiladi.
              </p>
            </div>
          </section>

          <aside
            style={{
              border: '1px solid #EBEBEB',
              borderRadius: '14px',
              padding: '25px',
              height: 'fit-content',
            }}
          >
            <h2 style={{ marginTop: 0 }}>Summary</h2>

            <div style={{ display: 'grid', gap: '15px', margin: '20px 0' }}>
              {cart.map((item) => {
                const product = item.Product || item.product;

                return (
                  <div
                    key={item.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '60px 1fr auto',
                      gap: '12px',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={getImageUrl(product?.image)}
                      alt={product?.name}
                      style={{
                        width: '60px',
                        height: '60px',
                        objectFit: 'contain',
                        borderRadius: '8px',
                        backgroundColor: '#F6F6F6',
                      }}
                    />

                    <div>
                      <b style={{ fontSize: '14px' }}>{product?.name}</b>
                      <p style={{ margin: '4px 0 0', color: '#777', fontSize: '13px' }}>
                        x{item.quantity}
                      </p>
                    </div>

                    <b>
                      {(Number(product?.price || 0) * item.quantity).toLocaleString()} so'm
                    </b>
                  </div>
                );
              })}
            </div>

            <div style={{ borderTop: '1px solid #EBEBEB', paddingTop: '18px', display: 'grid', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <b>{subtotal.toLocaleString()} so'm</b>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Shipping</span>
                <b>{shippingPrice.toLocaleString()} so'm</b>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '20px' }}>
                <span>Total</span>
                <b>{total.toLocaleString()} so'm</b>
              </div>
            </div>

            <button
              onClick={handleCreateOrder}
              disabled={creatingOrder}
              style={{
                width: '100%',
                marginTop: '25px',
                padding: '16px',
                backgroundColor: '#000',
                color: '#FFF',
                border: 'none',
                borderRadius: '8px',
                cursor: creatingOrder ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
              }}
            >
              {creatingOrder ? 'Order yaratilmoqda...' : 'Place Order'}
            </button>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}