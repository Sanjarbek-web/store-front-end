import React, { useEffect, useState } from 'react';
import {
  FiSmartphone,
  FiWatch,
  FiCamera,
  FiHeadphones,
  FiMonitor,
  FiSpeaker,
  FiGrid,
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const defaultIcons = [
  <FiSmartphone size={36} strokeWidth={1.5} />,
  <FiWatch size={36} strokeWidth={1.5} />,
  <FiCamera size={36} strokeWidth={1.5} />,
  <FiHeadphones size={36} strokeWidth={1.5} />,
  <FiMonitor size={36} strokeWidth={1.5} />,
  <FiSpeaker size={36} strokeWidth={1.5} />,
];

export default function CategorySection() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/category/all');
      setCategories(res.data.categories || []);
    } catch (error) {
      console.error('Kategoriyalarni olishda xato:', error);
    }
  };

  return (
    <section style={{ padding: '80px 50px', backgroundColor: '#FAFAFA', fontFamily: 'sans-serif' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
        }}
      >
        <h2 style={{ fontSize: '24px', fontWeight: '500', margin: 0, letterSpacing: '0.5px' }}>
          Browse By Category
        </h2>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button
            onClick={() => navigate('/products')}
            style={{
              border: 'none',
              background: 'transparent',
              fontSize: '16px',
              cursor: 'pointer',
              color: '#000',
              fontWeight: '600',
            }}
          >
            View all
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
        {categories.length === 0 ? (
          <p style={{ color: '#777' }}>Kategoriyalar hali mavjud emas.</p>
        ) : (
          categories.slice(0, 6).map((cat, index) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/products?categoryId=${cat.id}`)}
              style={{
                flex: 1,
                backgroundColor: '#EDEDED',
                borderRadius: '15px',
                padding: '40px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '15px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#000';
                e.currentTarget.style.color = '#FFF';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#EDEDED';
                e.currentTarget.style.color = '#000';
              }}
            >
              <div style={{ marginBottom: '5px' }}>
                {defaultIcons[index] || <FiGrid size={36} strokeWidth={1.5} />}
              </div>

              <span style={{ fontSize: '16px', fontWeight: '500', textAlign: 'center' }}>
                {cat.name}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}