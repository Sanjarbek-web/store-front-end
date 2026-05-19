import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const token = response.data.accessToken || response.data.token;

      if (token) {
        localStorage.setItem('token', token);
      }

      alert("Tizimga muvaffaqiyatli kirdingiz!");
      navigate('/home');
    } catch (error) {
      const status = error.response?.status;
      const message = error.response?.data?.message || "Email yoki parol noto'g'ri!";

      if (status === 403) {
        alert(message);
        navigate('/verify-otp', { state: { email } });
      } else {
        alert("Xato: " + message);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ height: 'auto', paddingBottom: '30px' }}>
        <h2>Tizimga kirish</h2>

        <form onSubmit={handleLogin} style={{ marginTop: '20px' }}>
          <input
            type="email"
            placeholder="Email pochtangiz"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />

          <input
            type="password"
            placeholder="Parol"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />

          <div style={{ textAlign: 'right', marginBottom: '15px' }}>
            <Link
              to="/forgot-password"
              style={{ color: '#4a90e2', fontSize: '14px', textDecoration: 'none', fontWeight: '500' }}
            >
              Parolni unutdingizmi?
            </Link>
          </div>

          <button type="submit" className="login-button">
            Kirish
          </button>
        </form>

        <p style={{ marginTop: '20px', fontSize: '14px', color: '#555', textAlign: 'center' }}>
          Akkauntingiz yo'qmi?{' '}
          <Link to="/register" style={{ color: '#4a90e2', textDecoration: 'none', fontWeight: 'bold' }}>
            Ro'yxatdan o'ting
          </Link>
        </p>
      </div>
    </div>
  );
}