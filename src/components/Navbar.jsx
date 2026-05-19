import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiShield,
  FiLogOut,
} from 'react-icons/fi';

export default function Navbar() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (token) {
      try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => {
              return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            })
            .join('')
        );

        const decodedToken = JSON.parse(jsonPayload);

        if (decodedToken.role === 'admin') {
          setIsAdmin(true);
        }
      } catch (error) {
        console.error("Tokenni o'qishda xatolik:", error);
      }
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const cleanSearch = search.trim();

    if (cleanSearch) {
      navigate(`/products?search=${encodeURIComponent(cleanSearch)}`);
    } else {
      navigate('/products');
    }
  };

  const handleLogout = () => {
    if (window.confirm('Tizimdan chiqmoqchimisiz?')) {
      localStorage.removeItem('token');
      navigate('/');
    }
  };

  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 50px',
        borderBottom: '1px solid #EBEBEB',
        backgroundColor: '#FFFFFF',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ fontSize: '24px', fontWeight: '900', letterSpacing: '-1px' }}>
        <Link to="/home" style={{ color: '#000', textDecoration: 'none' }}>
          cyber
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        <form
          onSubmit={handleSearch}
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#F5F5F5',
            padding: '10px 15px',
            borderRadius: '8px',
            width: '250px',
          }}
        >
          <button
            type="submit"
            style={{
              border: 'none',
              background: 'transparent',
              padding: 0,
              margin: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <FiSearch style={{ color: '#999', marginRight: '10px', fontSize: '18px' }} />
          </button>

          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              width: '100%',
            }}
          />
        </form>

        <nav style={{ display: 'flex', gap: '30px', fontWeight: '500', fontSize: '15px' }}>
          <Link to="/home" style={{ color: '#000', textDecoration: 'none' }}>
            Home
          </Link>

          <Link to="/products" style={{ color: '#888', textDecoration: 'none' }}>
            Products
          </Link>

          <span style={{ color: '#888', cursor: 'pointer' }}>About</span>
          <span style={{ color: '#888', cursor: 'pointer' }}>Contact Us</span>
        </nav>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '25px',
          fontSize: '22px',
          color: '#000',
          alignItems: 'center',
        }}
      >
        {isAdmin && (
          <Link
            to="/admin"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: 'bold',
              color: '#FFF',
              backgroundColor: '#000',
              padding: '8px 16px',
              borderRadius: '6px',
              textDecoration: 'none',
            }}
          >
            <FiShield /> Admin Panel
          </Link>
        )}

        <FiHeart
          style={{ cursor: 'pointer' }}
          title="Sevimlilar"
          onClick={() => alert("Wishlist backendda yo'q, hozircha demo holatda.")}
        />

        <Link to="/cart" style={{ color: '#000', display: 'flex', alignItems: 'center' }} title="Savatcha">
          <FiShoppingCart style={{ cursor: 'pointer' }} />
        </Link>

        <Link to="/profile" style={{ color: '#000', display: 'flex', alignItems: 'center' }} title="Mening profilim">
          <FiUser style={{ cursor: 'pointer' }} />
        </Link>

        <FiLogOut
          onClick={handleLogout}
          style={{ cursor: 'pointer', color: '#ff4757' }}
          title="Tizimdan chiqish"
        />
      </div>
    </header>
  );
}