import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Lock, Mail, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose }) => {
  const { loginAdmin, loginWithGoogle } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await loginAdmin(email, password);
      setIsLoading(false);
      if (success) {
        onClose();
      } else {
        setError('Invalid credentials. Please verify details and try again.');
      }
    } catch (err: any) {
      setError(err?.message || 'An error occurred during verification.');
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      await loginWithGoogle();
      // Since Google OAuth triggers redirect, we don't necessarily close the modal
    } catch (err: any) {
      setError(err?.message || 'An error occurred during Google Sign-in.');
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(45, 45, 45, 0.4)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1.5rem'
    }}>
      {/* Backdrop close */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: -1
        }} 
      />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        style={{
          backgroundColor: '#FCFCFA',
          border: '1px solid #A67C52',
          width: '100%',
          maxWidth: '450px',
          padding: '3rem 2.5rem',
          position: 'relative',
          boxShadow: '0 25px 60px rgba(45, 45, 45, 0.15)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#6D6D6D',
            transition: 'color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#2D2D2D'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#6D6D6D'}
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{
            fontSize: '0.75rem',
            letterSpacing: '0.25em',
            color: '#A67C52',
            fontWeight: 600,
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '0.5rem'
          }}>
            Maison Member Entrance
          </span>
          <h3 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2rem',
            color: '#2D2D2D',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Secure Access
          </h3>
          <div style={{
            width: '40px',
            height: '1px',
            backgroundColor: '#A67C52',
            margin: '1rem auto 0 auto'
          }} />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                backgroundColor: 'rgba(211, 47, 47, 0.04)',
                border: '1px solid rgba(211, 47, 47, 0.2)',
                padding: '0.875rem 1rem',
                fontSize: '0.8rem',
                color: '#D32F2F',
              }}
            >
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Email input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="admin-email" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="admin-email"
                type="email"
                placeholder="e.g. admin@nexoresha.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  paddingLeft: '2.75rem',
                  border: '1px solid #E2E2DD',
                  backgroundColor: '#FFFFFF',
                  fontSize: '0.9rem'
                }}
              />
              <Mail size={16} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#6D6D6D'
              }} />
            </div>
          </div>

          {/* Password input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="admin-password" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="admin-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  paddingLeft: '2.75rem',
                  border: '1px solid #E2E2DD',
                  backgroundColor: '#FFFFFF',
                  fontSize: '0.9rem'
                }}
              />
              <Lock size={16} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#6D6D6D'
              }} />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
            style={{
              width: '100%',
              marginTop: '1rem',
              padding: '1rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {isLoading ? (
              <div style={{
                width: '18px',
                height: '18px',
                border: '2px solid rgba(252, 252, 250, 0.3)',
                borderTopColor: '#FCFCFA',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
            ) : 'VERIFY & ENTER'}
          </button>
        </form>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          margin: '1.5rem 0',
          gap: '1rem'
        }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#E2E2DD' }} />
          <span style={{ fontSize: '0.65rem', color: '#6D6D6D', letterSpacing: '0.15em', fontWeight: 600 }}>OR</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#E2E2DD' }} />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '1rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.75rem',
            border: '1px solid #A67C52',
            backgroundColor: 'transparent',
            color: '#2D2D2D',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.15em',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            opacity: isLoading ? 0.7 : 1,
            transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.currentTarget.style.backgroundColor = 'rgba(166, 124, 82, 0.05)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading) {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'none';
            }
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.967v2.332C2.457 15.986 5.515 18 9 18z" fill="#34A853"/>
            <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707 0-.59.102-1.167.282-1.707V4.96H.967A8.996 8.996 0 000 9c0 1.452.348 2.827.967 4.04l2.997-2.333z" fill="#FBBC05"/>
            <path d="M9 3.58c1.32 0 2.507.454 3.44 1.347l2.58-2.58C13.46 1.077 11.424 0 9 0 5.515 0 2.457 2.014.967 4.96l2.997 2.333C4.672 5.164 6.656 3.58 9 3.58z" fill="#EA4335"/>
          </svg>
          CONTINUE WITH GOOGLE
        </button>

          {/* Demo Credentials Info Box */}
          <div style={{
            marginTop: '2.5rem',
            backgroundColor: '#EAE6DF',
            border: '1px solid #E2E2DD',
            padding: '1.25rem 1.5rem',
            fontSize: '0.75rem',
            lineHeight: '1.6',
            color: '#6D6D6D'
          }}>
            <p style={{ fontWeight: 600, color: '#2D2D2D', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Maison Demo Access
            </p>
            <p><strong>Email:</strong> admin@nexoresha.com</p>
            <p><strong>Password:</strong> admin123</p>
          </div>
      </motion.div>

      {/* Spinner animation inline */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
