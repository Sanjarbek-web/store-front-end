import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Register() {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await api.post('/auth/register', {
        firstname,
        lastname,
        email,
        password,
      });

      alert("Muvaffaqiyatli ro'yxatdan o'tdingiz! Emaildagi OTP kodni kiriting.");
      navigate('/verify-otp', { state: { email } });
    } catch (error) {
      alert("Xato: " + (error.response?.data?.message || "Noma'lum xatolik"));
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ height: 'auto', paddingBottom: '30px' }}>
        <h2>Ro'yxatdan o'tish</h2>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Ismingiz"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
            className="login-input"
          />

          <input
            type="text"
            placeholder="Familiyangiz"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            required
            className="login-input"
          />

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

          <button type="submit" className="login-button">
            Ro'yxatdan o'tish
          </button>
        </form>

        <p style={{ marginTop: '15px', fontSize: '14px', color: '#555' }}>
          Akkauntingiz bormi?{' '}
          <Link to="/" style={{ color: '#4a90e2', textDecoration: 'none' }}>
            Kirish
          </Link>
        </p>
      </div>
    </div>
  );
}