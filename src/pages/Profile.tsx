import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, MapPin, Save, LogOut, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Profile: React.FC = () => {
  const { user, updateUserProfile, setLoginModalOpen, logoutAdmin, navigateTo } = useApp();
  
  // Local state for form values
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  
  // Form status state
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  // Populate form fields when user state is loaded/changes
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setAddress(user.address || '');
      setCity(user.city || '');
      setZipCode(user.zipCode || '');
    }
  }, [user]);

  // Handle Save
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShowSuccess(false);

    if (!name.trim()) {
      setError('Please provide a name.');
      return;
    }

    setIsSaving(true);

    try {
      // Simulate network save delay for premium feel
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      updateUserProfile({
        name,
        phone,
        address,
        city,
        zipCode
      });
      
      setShowSuccess(true);
      
      // Auto-hide success alert after 4 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 400);
    } catch (err: any) {
      setError('Failed to save profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  // Get Initials for Avatar
  const getInitials = () => {
    if (!name) return 'C';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (!user) {
    return (
      <div 
        style={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1.5rem',
          backgroundColor: 'var(--bg-color)'
        }}
        className="animate-fade-in"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            maxWidth: '500px',
            width: '100%',
            backgroundColor: '#FCFCFA',
            border: '1px solid #A67C52',
            padding: '4rem 2.5rem',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(47, 41, 35, 0.08)'
          }}
        >
          <div 
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'rgba(166, 124, 82, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem auto',
              border: '1px solid rgba(166, 124, 82, 0.2)'
            }}
          >
            <Lock size={24} style={{ color: '#A67C52' }} />
          </div>
          
          <span style={{
            fontSize: '0.75rem',
            letterSpacing: '0.25em',
            color: '#A67C52',
            fontWeight: 600,
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '0.5rem'
          }}>
            Collector Coordinates
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.8rem',
            color: '#2D2D2D',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '1.5rem'
          }}>
            Access Restricted
          </h2>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            lineHeight: '1.7',
            marginBottom: '2.5rem'
          }}>
            Please enter the Maison portal to personalize your collector coordinates, configure delivery details, and manage orders.
          </p>

          <button
            onClick={() => setLoginModalOpen(true)}
            className="btn-primary"
            style={{
              width: '100%',
              padding: '1.1rem',
              fontWeight: 600,
              fontSize: '0.8rem',
              letterSpacing: '0.15em'
            }}
          >
            ENTER MAISON PORTAL
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div 
      style={{
        backgroundColor: 'var(--bg-color)',
        padding: '5rem 0 8rem 0',
        minHeight: '85vh'
      }} 
      className="animate-fade-in"
    >
      <div className="container" style={{ maxWidth: '900px' }}>
        
        {/* Success / Error Banners */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              style={{
                position: 'fixed',
                top: '100px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                backgroundColor: '#FCFCFA',
                border: '1px solid #A67C52',
                padding: '1rem 2rem',
                color: '#2D2D2D',
                boxShadow: '0 15px 35px rgba(166, 124, 82, 0.15)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                fontWeight: 500,
                letterSpacing: '0.05em'
              }}
            >
              <CheckCircle size={18} style={{ color: '#A67C52' }} />
              <span>COLLECTOR DETAILS SAVED SECURELY</span>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                backgroundColor: 'rgba(211, 47, 47, 0.04)',
                border: '1px solid rgba(211, 47, 47, 0.2)',
                padding: '1rem 1.5rem',
                fontSize: '0.85rem',
                color: '#D32F2F',
                marginBottom: '2rem'
              }}
            >
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dashboard Grid Header */}
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '2.5rem',
            marginBottom: '3.5rem',
            flexWrap: 'wrap',
            gap: '1.5rem'
          }}
        >
          <div>
            <span style={{
              fontSize: '0.8rem',
              color: 'var(--accent-color)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontWeight: 600,
              display: 'block',
              marginBottom: '0.5rem'
            }}>
              Private Portfolio
            </span>
            <h1 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.5rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              lineHeight: '1.2'
            }}>
              Collector Profile
            </h1>
          </div>

          <button
            onClick={() => {
              logoutAdmin();
              navigateTo('/');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'transparent',
              border: '1px solid var(--border-color)',
              padding: '0.75rem 1.5rem',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              transition: 'var(--transition-medium)'
            }}
            className="btn-logout"
          >
            <LogOut size={14} />
            SIGN OUT
          </button>
        </div>

        {/* Two Column Layout: Profile Header Card & Form */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '3.5rem',
            alignItems: 'start'
          }}
          className="profile-content-layout"
        >
          {/* Avatar and Info Card */}
          <div 
            style={{
              backgroundColor: '#FCFCFA',
              border: '1px solid var(--border-color)',
              padding: '2.5rem',
              textAlign: 'center',
              boxShadow: 'var(--shadow-subtle)',
              position: 'sticky',
              top: '110px'
            }}
            className="profile-info-card"
          >
            <div 
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                border: '2px solid #A67C52',
                padding: '4px',
                margin: '0 auto 1.5rem auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              {user.avatarUrl ? (
                <img 
                  src={user.avatarUrl} 
                  alt={user.name || 'User'} 
                  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} 
                />
              ) : (
                <div 
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(166, 124, 82, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.2rem',
                    color: '#A67C52',
                    fontWeight: 300
                  }}
                >
                  {getInitials()}
                </div>
              )}
            </div>

            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '0.5rem',
              wordBreak: 'break-word'
            }}>
              {user.name || 'Collector'}
            </h3>
            
            <p style={{
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
              wordBreak: 'break-all'
            }}>
              {user.email}
            </p>

            <div style={{
              width: '30px',
              height: '1px',
              backgroundColor: '#A67C52',
              margin: '0 auto 1.5rem auto'
            }} />

            <div style={{
              display: 'inline-block',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              backgroundColor: 'rgba(166, 124, 82, 0.08)',
              color: '#A67C52',
              padding: '0.5rem 1rem',
              border: '1px solid rgba(166, 124, 82, 0.15)'
            }}>
              Maison Member
            </div>
          </div>

          {/* Edit Form */}
          <form 
            onSubmit={handleSave} 
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2.5rem'
            }}
          >
            {/* Section 1: Account Information */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h4 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.1rem',
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '0.75rem'
              }}>
                Personal Coordinates
              </h4>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.5rem'
              }} className="form-double-col">
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="name-input">Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="name-input"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      style={{ width: '100%', paddingLeft: '2.5rem' }}
                      placeholder="Your full name"
                    />
                    <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="email-input">Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="email-input"
                      type="email"
                      value={user.email}
                      disabled
                      style={{ 
                        width: '100%', 
                        paddingLeft: '2.5rem',
                        cursor: 'not-allowed',
                        opacity: 0.6,
                        backgroundColor: '#EAE6DF'
                      }}
                    />
                    <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  </div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    Email identity cannot be modified
                  </span>
                </div>

              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '50%' }} className="phone-col-width">
                <label htmlFor="phone-input">Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="phone-input"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 99999 99999"
                    style={{ width: '100%', paddingLeft: '2.5rem' }}
                  />
                  <Phone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>
            </div>

            {/* Section 2: Shipping Destination */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h4 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.1rem',
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '0.75rem'
              }}>
                Shipping Coordinates
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="address-input">Street Address</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="address-input"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Suite, apartment, street address"
                    style={{ width: '100%', paddingLeft: '2.5rem' }}
                  />
                  <MapPin size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.5rem'
              }} className="form-double-col">
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="city-input">City</label>
                  <input
                    id="city-input"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. New Delhi"
                    style={{ width: '100%' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="zip-input">Postal / Zip Code</label>
                  <input
                    id="zip-input"
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="e.g. 110001"
                    style={{ width: '100%' }}
                  />
                </div>

              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="btn-primary"
              disabled={isSaving}
              style={{
                marginTop: '1rem',
                padding: '1.1rem 2rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                opacity: isSaving ? 0.7 : 1,
                cursor: isSaving ? 'not-allowed' : 'pointer',
                alignSelf: 'flex-start',
                width: 'auto'
              }}
            >
              {isSaving ? (
                <div 
                  style={{
                    width: '18px',
                    height: '18px',
                    border: '2px solid rgba(252, 252, 250, 0.3)',
                    borderTopColor: '#FCFCFA',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite'
                  }} 
                />
              ) : (
                <>
                  <Save size={16} />
                  <span>SAVE DETAILS</span>
                </>
              )}
            </button>

          </form>
        </div>

      </div>

      {/* Responsive Inline CSS overrides */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .btn-logout:hover {
          background-color: rgba(47, 41, 35, 0.05) !important;
          border-color: var(--text-primary) !important;
        }

        @media (max-width: 768px) {
          .profile-content-layout {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          
          .profile-info-card {
            position: relative !important;
            top: 0 !important;
            padding: 2rem 1.5rem !important;
          }
          
          .form-double-col {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          
          .phone-col-width {
            max-width: 100% !important;
          }
          
          .btn-primary {
            width: 100% !important;
            align-self: stretch !important;
          }
        }
      `}</style>
    </div>
  );
};
