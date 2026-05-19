import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  // Qaysi qadamda turganimizni bilish uchun state
  // 1 = Email so'rash qadami, 2 = Kod va yangi parol so'rash qadami
  const [step, setStep] = useState(1); 
  const navigate = useNavigate();

  // 1-QADAM: Pochtaga kod jo'natish
  const handleSendCode = async (e) => {
    e.preventDefault();
    try {
      // Backend yo'lini o'zingizning auth.routes.js dagi nomiga moslang
      await axios.post('http://localhost:4000/api/auth/forgot-password', { email });
      alert("Pochtangizga parolni tiklash kodi yuborildi!");
      setStep(2); // 2-qadamga o'tamiz
    } catch (error) {
      alert("Xato: " + (error.response?.data?.message || "Bunday email topilmadi"));
    }
  };

  // 2-QADAM: Yangi parolni saqlash
  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/api/auth/reset-password', { 
        email, 
        otp: Number(otp.trim()), // Kodni raqam qilib yuboramiz
        newPassword 
      });
      alert("Parolingiz muvaffaqiyatli yangilandi! Endi tizimga kirishingiz mumkin.");
      navigate('/'); // Loginga qaytamiz
    } catch (error) {
      alert("Xato: " + (error.response?.data?.message || "Xatolik yuz berdi"));
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Parolni tiklash</h2>
        
        {step === 1 ? (
          // --- BIRINCHI OYNA (EMAIL KIRITISH) ---
          <form onSubmit={handleSendCode}>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
              Akkauntingizga ulangan pochtani kiriting.
            </p>
            <input 
              type="email" 
              placeholder="Email pochtangiz" 
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className="login-input"
            />
            <button type="submit" className="login-button">
              Kod yuborish
            </button>
          </form>
        ) : (
          // --- IKKINCHI OYNA (KOD VA YANGI PAROL) ---
          <form onSubmit={handleResetPassword}>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>
              <b>{email}</b> manziliga kelgan kodni va yangi parolni kiriting.
            </p>
            <input 
              type="text" 
              placeholder="6 xonali tasdiqlash kodi" 
              value={otp}
              onChange={(e) => setOtp(e.target.value)} 
              required 
              maxLength={6}
              className="login-input"
              style={{ textAlign: 'center', letterSpacing: '3px' }}
            />
            <input 
              type="password" 
              placeholder="Yangi parolingizni kiriting" 
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)} 
              required 
              minLength={6}
              className="login-input"
            />
            <button type="submit" className="login-button">
              Parolni yangilash
            </button>
          </form>
        )}

        <p style={{ marginTop: '15px', fontSize: '14px', textAlign: 'center' }}>
          <Link to="/" style={{ color: '#4a90e2', textDecoration: 'none' }}>Ortga qaytish</Link>
        </p>
      </div>
    </div>
  );
}