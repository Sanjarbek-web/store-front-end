import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import api from '../utils/api';

export default function OtpVerify() {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || '';

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Email topilmadi. Iltimos, qayta ro'yxatdan o'ting.");
      navigate('/register');
      return;
    }

    try {
      await api.post('/auth/verify', {
        email,
        otp,
      });

      alert("Akkountingiz muvaffaqiyatli tasdiqlandi! Endi tizimga kirishingiz mumkin.");
      navigate('/');
    } catch (error) {
      alert("Xato: " + (error.response?.data?.message || "Kod noto'g'ri yoki eskirgan"));
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Kodni tasdiqlash</h2>

        {email ? (
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            <b>{email}</b> manziliga yuborilgan 6 xonali kodni kiriting.
          </p>
        ) : (
          <p style={{ color: '#ff4757', fontSize: '14px', marginBottom: '20px' }}>
            Email topilmadi. Qaytadan ro'yxatdan o'ting.
          </p>
        )}

        <form onSubmit={handleVerify}>
          <input
            type="text"
            placeholder="123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            maxLength={6}
            className="login-input"
            style={{ textAlign: 'center', fontSize: '20px', letterSpacing: '5px' }}
          />

          <button type="submit" className="login-button">
            Tasdiqlash
          </button>
        </form>

        <p style={{ marginTop: '15px', fontSize: '14px' }}>
          <Link to="/" style={{ color: '#4a90e2', textDecoration: 'none' }}>
            Login sahifasiga qaytish
          </Link>
        </p>
      </div>
    </div>
  );
}