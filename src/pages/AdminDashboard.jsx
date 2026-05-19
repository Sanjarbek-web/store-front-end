import React, { useEffect, useState } from 'react';
import { FiBox, FiGrid, FiTruck, FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import api from '../utils/api';

const API_URL = 'http://localhost:4000';

function getImageUrl(image) {
  if (!image) return 'https://via.placeholder.com/80x80?text=No+Image';
  if (image.startsWith('http')) return image;
  return `${API_URL}${image}`;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [shippings, setShippings] = useState([]);
  const [orders, setOrders] = useState([]);

  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
  });

  const [newShipping, setNewShipping] = useState({
    name: '',
    price: '',
    description: '',
    estimatedDays: '',
  });

  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    oldPrice: '',
    brand: '',
    color: '',
    memory: '',
    stock: '',
    categoryId: '',
    image: null,
    isNewArrival: false,
    isBestSeller: false,
    isFeatured: false,
    isDiscount: false,
  });

  const fetchAll = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        api.get('/product/all'),
        api.get('/category/all'),
      ]);

      setProducts(productsRes.data.products || []);
      setCategories(categoriesRes.data.categories || []);
    } catch (error) {
      alert("Admin ma'lumotlarini olishda xato: " + (error.response?.data?.message || error.message));
    }

    try {
      const shippingRes = await api.get('/shipping/all');
      setShippings(shippingRes.data.shippings || []);
    } catch {
      setShippings([]);
    }

    try {
      const ordersRes = await api.get('/order/all');
      setOrders(ordersRes.data.orders || []);
    } catch {
      setOrders([]);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const createCategory = async (e) => {
    e.preventDefault();

    try {
      await api.post('/category/add', newCategory);

      alert("Kategoriya qo'shildi!");
      setNewCategory({ name: '', description: '' });
      fetchAll();
    } catch (error) {
      alert("Kategoriya qo'shilmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm("Kategoriyani o'chirasizmi?")) return;

    try {
      await api.delete(`/category/delete/${id}`);
      fetchAll();
    } catch (error) {
      alert("Kategoriya o'chmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const createProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(newProduct).forEach(([key, value]) => {
      if (value !== '' && value !== null) {
        formData.append(key, value);
      }
    });

    try {
      await api.post('/product/create', formData);

      alert("Mahsulot qo'shildi!");
      setNewProduct({
        name: '',
        description: '',
        price: '',
        oldPrice: '',
        brand: '',
        color: '',
        memory: '',
        stock: '',
        categoryId: '',
        image: null,
        isNewArrival: false,
        isBestSeller: false,
        isFeatured: false,
        isDiscount: false,
      });

      fetchAll();
    } catch (error) {
      alert("Mahsulot qo'shilmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Mahsulotni o'chirasizmi?")) return;

    try {
      await api.delete(`/product/delete/${id}`);
      fetchAll();
    } catch (error) {
      alert("Mahsulot o'chmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const createShipping = async (e) => {
    e.preventDefault();

    try {
      await api.post('/shipping/create', {
        name: newShipping.name,
        price: Number(newShipping.price),
        description: newShipping.description,
        estimatedDays: newShipping.estimatedDays,
      });

      alert("Shipping qo'shildi!");
      setNewShipping({
        name: '',
        price: '',
        description: '',
        estimatedDays: '',
      });

      fetchAll();
    } catch (error) {
      alert("Shipping qo'shilmadi: " + (error.response?.data?.message || error.message));
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await api.patch(`/order/update/${id}`, { status });
      fetchAll();
    } catch (error) {
      alert("Status o'zgarmadi: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F6F6F6', fontFamily: 'sans-serif' }}>
      <header
        style={{
          backgroundColor: '#000',
          color: '#FFF',
          padding: '22px 50px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h1 style={{ margin: 0 }}>Cyber Admin</h1>

        <Link to="/home" style={{ color: '#FFF', textDecoration: 'none', fontWeight: 'bold' }}>
          Home
        </Link>
      </header>

      <main style={{ padding: '35px 50px' }}>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
          {[
            ['products', 'Products', <FiBox />],
            ['categories', 'Categories', <FiGrid />],
            ['shipping', 'Shipping', <FiTruck />],
            ['orders', 'Orders', <FiShoppingBag />],
          ].map(([key, title, icon]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              style={{
                padding: '13px 18px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: activeTab === key ? '#000' : '#FFF',
                color: activeTab === key ? '#FFF' : '#000',
                cursor: 'pointer',
                fontWeight: 'bold',
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
              }}
            >
              {icon} {title}
            </button>
          ))}
        </div>

        {activeTab === 'products' && (
          <section>
            <form
              onSubmit={createProduct}
              style={{
                backgroundColor: '#FFF',
                borderRadius: '14px',
                padding: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '14px',
                marginBottom: '25px',
              }}
            >
              <h2 style={{ gridColumn: '1 / 4', marginTop: 0 }}>Mahsulot qo‘shish</h2>

              <input required placeholder="Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} style={inputStyle} />
              <input required type="number" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} style={inputStyle} />
              <input type="number" placeholder="Old price" value={newProduct.oldPrice} onChange={(e) => setNewProduct({ ...newProduct, oldPrice: e.target.value })} style={inputStyle} />
              <input placeholder="Brand" value={newProduct.brand} onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })} style={inputStyle} />
              <input placeholder="Color" value={newProduct.color} onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })} style={inputStyle} />
              <input placeholder="Memory" value={newProduct.memory} onChange={(e) => setNewProduct({ ...newProduct, memory: e.target.value })} style={inputStyle} />
              <input required type="number" placeholder="Stock" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} style={inputStyle} />

              <select required value={newProduct.categoryId} onChange={(e) => setNewProduct({ ...newProduct, categoryId: e.target.value })} style={inputStyle}>
                <option value="">Category tanlang</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              <input type="file" accept="image/*" onChange={(e) => setNewProduct({ ...newProduct, image: e.target.files[0] })} style={inputStyle} />

              <textarea
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                style={{ ...inputStyle, gridColumn: '1 / 4', minHeight: '90px' }}
              />

              <div style={{ gridColumn: '1 / 4', display: 'flex', gap: '20px' }}>
                {['isNewArrival', 'isBestSeller', 'isFeatured', 'isDiscount'].map((field) => (
                  <label key={field}>
                    <input
                      type="checkbox"
                      checked={newProduct[field]}
                      onChange={(e) => setNewProduct({ ...newProduct, [field]: e.target.checked })}
                    />{' '}
                    {field}
                  </label>
                ))}
              </div>

              <button type="submit" style={{ ...blackButton, gridColumn: '1 / 4' }}>
                Product saqlash
              </button>
            </form>

            <div style={{ backgroundColor: '#FFF', borderRadius: '14px', padding: '20px' }}>
              <h2>Mahsulotlar</h2>

              <div style={{ display: 'grid', gap: '12px' }}>
                {products.map((product) => (
                  <div
                    key={product.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '70px 1fr auto auto',
                      gap: '15px',
                      alignItems: 'center',
                      borderBottom: '1px solid #eee',
                      padding: '10px 0',
                    }}
                  >
                    <img src={getImageUrl(product.image)} alt={product.name} style={{ width: 60, height: 60, objectFit: 'contain' }} />

                    <div>
                      <b>{product.name}</b>
                      <p style={{ margin: '5px 0 0', color: '#777' }}>
                        {Number(product.price || 0).toLocaleString()} so'm | stock: {product.stock}
                      </p>
                    </div>

                    <Link to={`/product/${product.id}`} style={{ color: '#000' }}>
                      View
                    </Link>

                    <button onClick={() => deleteProduct(product.id)} style={dangerButton}>
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'categories' && (
          <section>
            <form
              onSubmit={createCategory}
              style={{
                backgroundColor: '#FFF',
                borderRadius: '14px',
                padding: '24px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr auto',
                gap: '14px',
                marginBottom: '25px',
              }}
            >
              <input required placeholder="Category name" value={newCategory.name} onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })} style={inputStyle} />
              <input placeholder="Description" value={newCategory.description} onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })} style={inputStyle} />
              <button type="submit" style={blackButton}>Qo‘shish</button>
            </form>

            <div style={{ backgroundColor: '#FFF', borderRadius: '14px', padding: '20px' }}>
              <h2>Kategoriyalar</h2>

              {categories.map((category) => (
                <div key={category.id} style={rowStyle}>
                  <div>
                    <b>{category.name}</b>
                    <p style={{ margin: '5px 0 0', color: '#777' }}>{category.description}</p>
                  </div>

                  <button onClick={() => deleteCategory(category.id)} style={dangerButton}>
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'shipping' && (
          <section>
            <form
              onSubmit={createShipping}
              style={{
                backgroundColor: '#FFF',
                borderRadius: '14px',
                padding: '24px',
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr) auto',
                gap: '14px',
                marginBottom: '25px',
              }}
            >
              <input required placeholder="Name" value={newShipping.name} onChange={(e) => setNewShipping({ ...newShipping, name: e.target.value })} style={inputStyle} />
              <input required type="number" placeholder="Price" value={newShipping.price} onChange={(e) => setNewShipping({ ...newShipping, price: e.target.value })} style={inputStyle} />
              <input placeholder="Description" value={newShipping.description} onChange={(e) => setNewShipping({ ...newShipping, description: e.target.value })} style={inputStyle} />
              <input placeholder="Estimated days" value={newShipping.estimatedDays} onChange={(e) => setNewShipping({ ...newShipping, estimatedDays: e.target.value })} style={inputStyle} />
              <button type="submit" style={blackButton}>Qo‘shish</button>
            </form>

            <div style={{ backgroundColor: '#FFF', borderRadius: '14px', padding: '20px' }}>
              <h2>Shipping methods</h2>

              {shippings.map((shipping) => (
                <div key={shipping.id} style={rowStyle}>
                  <div>
                    <b>{shipping.name}</b>
                    <p style={{ margin: '5px 0 0', color: '#777' }}>
                      {shipping.description || shipping.estimatedDays}
                    </p>
                  </div>

                  <b>{Number(shipping.price || 0).toLocaleString()} so'm</b>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'orders' && (
          <section style={{ backgroundColor: '#FFF', borderRadius: '14px', padding: '20px' }}>
            <h2>Orders</h2>

            {orders.length === 0 ? (
              <p style={{ color: '#777' }}>Orderlar yo‘q.</p>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {orders.map((order) => (
                  <div
                    key={order.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr auto auto',
                      gap: '20px',
                      alignItems: 'center',
                      padding: '15px',
                      border: '1px solid #eee',
                      borderRadius: '10px',
                    }}
                  >
                    <div>
                      <b>Order #{order.id.slice(0, 8)}</b>
                      <p style={{ margin: '5px 0 0', color: '#777' }}>
                        {new Date(order.createdAt).toLocaleString()} | {Number(order.totalPrice || 0).toLocaleString()} so'm
                      </p>
                    </div>

                    <b>{order.status}</b>

                    <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)} style={inputStyle}>
                      <option value="pending">pending</option>
                      <option value="paid">paid</option>
                      <option value="cancelled">cancelled</option>
                      <option value="delivered">delivered</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

const inputStyle = {
  padding: '12px',
  border: '1px solid #DDD',
  borderRadius: '8px',
  boxSizing: 'border-box',
};

const blackButton = {
  padding: '12px 18px',
  backgroundColor: '#000',
  color: '#FFF',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
};

const dangerButton = {
  padding: '10px 12px',
  backgroundColor: '#ff4757',
  color: '#FFF',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
};

const rowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottom: '1px solid #eee',
  padding: '14px 0',
};