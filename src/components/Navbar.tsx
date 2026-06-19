import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { AdminLoginModal } from './AdminLoginModal';
import { OrderTracking } from './OrderTracking';
import { AnnouncementBar } from './AnnouncementBar';
import { motion, AnimatePresence } from 'framer-motion';



export const Navbar: React.FC = () => {
  const { 
    cartCount, setCartOpen, currentRoute, navigateTo, searchQuery, setSearchQuery, 
    isAdmin, logoutAdmin, user, isLoginModalOpen, setLoginModalOpen 
  } = useApp();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [isTrackingModalOpen, setTrackingModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchInputFocused, setSearchInputFocused] = useState(false);

  const searchPanelRef = React.useRef<HTMLDivElement>(null);
  const searchButtonRef = React.useRef<HTMLButtonElement>(null);
  
  const profilePanelRef = React.useRef<HTMLDivElement>(null);
  const profileButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profilePanelRef.current && 
        !profilePanelRef.current.contains(event.target as Node) &&
        profileButtonRef.current &&
        !profileButtonRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isProfileOpen]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchPanelRef.current && 
        !searchPanelRef.current.contains(event.target as Node) &&
        searchButtonRef.current &&
        !searchButtonRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
      }
    };

    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSearchOpen]);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (sectionId === 'products') {
      navigateTo('/products');
      return;
    }

    if (currentRoute !== '/') {
      // Navigate home first, then scroll
      navigateTo('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigateTo('/products');
  };

  return (
    <>
      <AnnouncementBar />
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: isScrolled ? 'rgba(242, 236, 226, 0.92)' : 'rgba(242, 236, 226, 0.82)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: isScrolled ? '0 4px 20px rgba(47, 41, 35, 0.03)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
      }}>
      <div className="container" style={{
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Mobile menu toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-primary)'
          }}
          className="mobile-toggle-btn"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Logo & Brand Name */}
        <a 
          href="/" 
          onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.25rem',
            letterSpacing: '0.2em',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            fontWeight: 400
          }}
          className="brand-logo-container"
        >
          <img 
            src="/favicon.ico" 
            alt="Nexoresha Seran Logo" 
            style={{ 
              height: '34px', 
              width: 'auto', 
              display: 'block', 
              objectFit: 'contain' 
            }} 
            className="brand-logo-img"
          />
          <span className="brand-text">NEXORESHA SERAN</span>
        </a>

        {/* Center Desktop Links */}
        <nav className="desktop-nav" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2.5rem'
        }}>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
            className={`nav-link ${currentRoute === '/' ? 'active' : ''}`}
          >
            Home
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('categories'); }}
            className="nav-link"
          >
            Collections
          </a>
          <a 
            href="/products" 
            onClick={(e) => { e.preventDefault(); handleNavClick('products'); }}
            className={`nav-link ${currentRoute === '/products' ? 'active' : ''}`}
          >
            Products
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('reviews'); }}
            className="nav-link"
          >
            Reviews
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}
            className="nav-link"
          >
            Contact
          </a>
        </nav>

        {/* Right Icons */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <button 
            ref={searchButtonRef}
            onClick={() => setSearchOpen(!isSearchOpen)}
            className="nav-icon-btn"
            title="Search"
          >
            <Search size={20} />
          </button>
          
          <button 
            onClick={() => setCartOpen(true)}
            className="nav-icon-btn"
            style={{ position: 'relative' }}
            title="Cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--accent-color)',
                color: '#FFFFFF',
                fontSize: '0.65rem',
                fontWeight: 600,
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-sans)'
              }}>
                {cartCount}
              </span>
            )}
          </button>

          <button 
            ref={profileButtonRef}
            onClick={() => setProfileOpen(!isProfileOpen)}
            className="nav-icon-btn"
            title="Profile"
          >
            <User size={20} />
          </button>
        </div>
      </div>

      {/* Slide down Search Input */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            ref={searchPanelRef}
            initial={{ opacity: 0, y: -20, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -20, scaleY: 0.95 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              top: '84px',
              left: 0,
              right: 0,
              marginLeft: 'auto',
              marginRight: 'auto',
              width: '75%',
              maxWidth: '900px',
              zIndex: 49,
              pointerEvents: 'auto'
            }}
            className="luxury-search-drawer-container"
          >
            <form onSubmit={handleSearchSubmit} className={`luxury-search-drawer-panel ${isSearchInputFocused ? 'is-focused' : ''}`}>
              <div className="luxury-search-input-wrapper">
                <Search size={22} className="luxury-search-icon" style={{ color: '#B48A5A', flexShrink: 0 }} />
                <input 
                  type="text" 
                  placeholder="Search premium fragrances (Oud, Rose, Vanilla...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchInputFocused(true)}
                  onBlur={() => setSearchInputFocused(false)}
                  className="luxury-search-input"
                  autoFocus
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button type="submit" className="luxury-search-btn">
                  SEARCH
                </button>
                <button 
                  type="button" 
                  onClick={() => setSearchOpen(false)}
                  className="luxury-search-close-btn"
                  title="Close Search"
                >
                  <X size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Modal / Popover */}
      <AnimatePresence>
        {isProfileOpen && (
          <motion.div
            ref={profilePanelRef}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              top: '84px',
              right: '2rem',
              width: '320px',
              zIndex: 49,
              pointerEvents: 'auto'
            }}
            className="luxury-profile-dropdown-container"
          >
            <div className="luxury-profile-dropdown-panel">
              {/* Close button */}
              <button 
                onClick={() => setProfileOpen(false)}
                className="luxury-profile-close-btn"
                title="Close Profile"
              >
                <X size={14} />
              </button>

              {/* Header Section */}
              <div className="luxury-profile-header">
                <div className="luxury-avatar-container" style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {user?.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.name || 'User'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : isAdmin ? (
                    <span className="luxury-avatar-initials">MA</span>
                  ) : (
                    <User size={18} style={{ color: '#B48A5A' }} />
                  )}
                </div>
                <div className="luxury-profile-meta">
                  <h4 className="luxury-profile-title" style={{ textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {user?.name || (isAdmin ? 'MAISON ADMIN' : 'MEMBER ACCESS')}
                  </h4>
                  <p className="luxury-profile-subtitle" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
                    {user?.email || (isAdmin ? 'Administrator Access' : 'Maison Guest Profile')}
                  </p>
                  <span className="luxury-profile-badge">
                    {isAdmin ? 'VERIFIED ADMIN' : 'MEMBER PORTAL'}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="luxury-profile-divider" />

              {/* Menu Items */}
              <div className="luxury-profile-menu">
                {isAdmin ? (
                  <>
                    <div 
                      onClick={() => { setProfileOpen(false); navigateTo('/admin'); }}
                      className="luxury-profile-row"
                    >
                      <span>Dashboard</span>
                      <span className="luxury-row-arrow">→</span>
                    </div>
                    <div 
                      onClick={() => { setProfileOpen(false); navigateTo('/profile'); }}
                      className="luxury-profile-row"
                    >
                      <span>My Profile</span>
                      <span className="luxury-row-arrow">→</span>
                    </div>
                    <div 
                      onClick={() => { setProfileOpen(false); setTrackingModalOpen(true); }}
                      className="luxury-profile-row"
                    >
                      <span>Track Order</span>
                      <span className="luxury-row-arrow">→</span>
                    </div>
                    <div 
                      onClick={() => { setProfileOpen(false); logoutAdmin(); }}
                      className="luxury-profile-row luxury-logout-row"
                    >
                      <span>Logout</span>
                      <span className="luxury-row-arrow">→</span>
                    </div>
                  </>
                ) : (
                  <>
                    {user ? (
                      <>
                        <div 
                          onClick={() => { setProfileOpen(false); navigateTo('/profile'); }}
                          className="luxury-profile-row"
                        >
                          <span>My Profile</span>
                          <span className="luxury-row-arrow">→</span>
                        </div>
                        <div 
                          onClick={() => { setProfileOpen(false); logoutAdmin(); }}
                          className="luxury-profile-row luxury-logout-row"
                        >
                          <span>Logout</span>
                          <span className="luxury-row-arrow">→</span>
                        </div>
                      </>
                    ) : (
                      <div 
                        onClick={() => { setProfileOpen(false); setLoginModalOpen(true); }}
                        className="luxury-profile-row"
                      >
                        <span>Member Login</span>
                        <span className="luxury-row-arrow">→</span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="mobile-menu" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          height: 'calc(100vh - 80px)',
          overflowY: 'auto',
          backgroundColor: 'rgba(253, 250, 244, 0.96)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 48,
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          animation: 'fadeIn 0.3s ease',
          borderBottom: '1px solid var(--border-color)',
          boxShadow: '0 10px 30px rgba(47, 41, 35, 0.08)'
        }}>
          {isAdmin && (
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); navigateTo('/admin'); }}
              style={{ fontSize: '1.5rem', textDecoration: 'none', color: 'var(--accent-color)', fontFamily: 'var(--font-serif)', fontWeight: 600 }}
            >
              Admin Dashboard
            </a>
          )}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}
            style={{ fontSize: '1.5rem', textDecoration: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}
          >
            Home
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('categories'); }}
            style={{ fontSize: '1.5rem', textDecoration: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}
          >
            Collections
          </a>
          <a 
            href="/products" 
            onClick={(e) => { e.preventDefault(); handleNavClick('products'); }}
            style={{ fontSize: '1.5rem', textDecoration: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}
          >
            Products
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('reviews'); }}
            style={{ fontSize: '1.5rem', textDecoration: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}
          >
            Reviews
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}
            style={{ fontSize: '1.5rem', textDecoration: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-serif)' }}
          >
            Contact
          </a>
        </div>
      )}

      {/* Inline styles for Navbar links hover, scroll effects, and responsiveness */}
      <style>{`
        /* Luxury Search Drawer Styles */
        .luxury-search-drawer-panel {
          width: 100%;
          height: 68px; /* Reduced from 84px */
          border-radius: 20px;
          padding: 8px 16px; /* Reduced internal padding from 12px 20px */
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          overflow: hidden;
          background: rgba(255, 248, 238, 0.62) !important;
          backdrop-filter: blur(24px) !important;
          -webkit-backdrop-filter: blur(24px) !important;
          border: 1px solid rgba(180, 138, 90, 0.28) !important;
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.55), 
            0 20px 60px rgba(47, 41, 35, 0.12), 
            0 8px 24px rgba(47, 41, 35, 0.06) !important;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .luxury-search-drawer-panel.is-focused {
          background: rgba(255, 248, 238, 0.75) !important;
          border-color: rgba(180, 138, 90, 0.55) !important;
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.55), 
            0 20px 60px rgba(47, 41, 35, 0.16), 
            0 8px 24px rgba(47, 41, 35, 0.08), 
            0 0 0 2px rgba(180, 138, 90, 0.18) !important;
        }

        .luxury-search-input-wrapper {
          display: flex;
          align-items: center;
          flex: 1;
          padding-left: 8px;
        }

        .luxury-search-input {
          flex: 1;
          background: transparent !important;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
          font-family: var(--font-serif) !important;
          font-size: 17px !important; /* Reduced from 21px */
          color: #2F2923 !important;
          padding: 0 0 0 12px !important; /* Reduced padding */
          height: 100% !important;
        }

        .luxury-search-input::placeholder {
          color: rgba(110, 98, 86, 0.55) !important; /* Lowered opacity from 0.75 to 0.55 */
          font-family: var(--font-serif) !important;
          font-style: italic !important;
          font-size: 15px !important; /* Reduced from 19px */
        }

        .luxury-search-btn {
          height: 44px; /* Reduced from 56px */
          padding: 0 1.5rem; /* Reduced from 2rem */
          border-radius: 16px; /* Spec says 16px-18px */
          background: linear-gradient(135deg, #C49A6C, #B48A5A) !important;
          color: #FFFDF9 !important;
          border: none !important;
          font-family: var(--font-sans) !important;
          font-size: 0.75rem !important;
          font-weight: 600 !important;
          letter-spacing: 2px !important;
          text-transform: uppercase !important;
          cursor: pointer !important;
          box-shadow: 0 6px 16px rgba(180, 138, 90, 0.22) !important;
          transition: all 0.35s ease !important;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .luxury-search-btn:hover {
          transform: translateY(-2px) scale(1.02) !important;
          box-shadow: 0 10px 22px rgba(180, 138, 90, 0.28) !important;
        }

        .luxury-search-close-btn {
          width: 44px; /* Match height */
          height: 44px; /* Match height */
          border-radius: 16px; /* Match search btn */
          background: rgba(255, 255, 255, 0.4) !important;
          border: 1px solid rgba(180, 138, 90, 0.15) !important;
          color: #6E6256 !important;
          cursor: pointer !important;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.35s ease !important;
          flex-shrink: 0;
        }

        .luxury-search-close-btn:hover {
          background: rgba(255, 255, 255, 0.75) !important;
          color: #B48A5A !important;
          border-color: rgba(180, 138, 90, 0.3) !important;
          transform: scale(1.03) !important;
        }

        /* Tablet Drawer Width */
        @media (max-width: 1024px) {
          .luxury-search-drawer-container {
            width: 85% !important; /* Adjusted from 90% */
          }
        }

        /* Mobile Drawer Stacking */
        @media (max-width: 768px) {
          .luxury-search-drawer-container {
            width: 92% !important;
            top: 80px !important;
          }

          .luxury-search-drawer-panel {
            height: auto;
            flex-direction: column;
            align-items: stretch;
            padding: 14px;
            border-radius: 18px;
            gap: 12px;
          }

          .luxury-search-input-wrapper {
            padding-left: 0;
          }

          .luxury-search-input {
            font-size: 15px !important;
            padding-left: 8px !important;
          }

          .luxury-search-input::placeholder {
            font-size: 14px !important;
          }

          .luxury-search-btn {
            height: 42px;
            flex: 1;
            border-radius: 12px;
          }

          .luxury-search-close-btn {
            height: 42px;
            width: 42px;
            border-radius: 12px;
          }
        }

        .nav-link {
          font-size: 0.8rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          text-decoration: none;
          color: var(--text-muted);
          transition: var(--transition-medium);
          position: relative;
          padding: 0.25rem 0;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--accent-color) !important;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 1px;
          background-color: var(--accent-color);
          transition: var(--transition-medium);
        }
        .nav-link:hover::after, .nav-link.active::after {
          width: 100%;
        }
        .nav-icon-btn {
          background: none !important;
          border: none !important;
          cursor: pointer !important;
          color: var(--text-primary) !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          transition: var(--transition-medium) !important;
          padding: 6px !important;
          border-radius: 50% !important;
        }
        .nav-icon-btn:hover {
          color: var(--accent-color) !important;
          transform: scale(1.12) !important;
          filter: drop-shadow(0 0 4px rgba(180, 138, 90, 0.35)) !important;
        }
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: block !important;
          }
          .brand-text {
            font-size: 1rem !important;
            letter-spacing: 0.1em !important;
          }
          .brand-logo-img {
            height: 28px !important;
          }
        }
        @media (max-width: 420px) {
          .brand-text {
            font-size: 0.82rem !important;
            letter-spacing: 0.08em !important;
          }
          .brand-logo-container {
            gap: 8px !important;
          }
        }

        /* Luxury Profile Dropdown Styles */
        .luxury-profile-dropdown-panel {
          width: 100%;
          border-radius: 24px;
          padding: 1.5rem;
          background: rgba(253, 250, 244, 0.72) !important;
          backdrop-filter: blur(24px) !important;
          -webkit-backdrop-filter: blur(24px) !important;
          border: 1px solid rgba(180, 138, 90, 0.25) !important;
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.55), 
            0 20px 50px rgba(47, 41, 35, 0.1) !important;
          position: relative;
          overflow: hidden;
        }

        .luxury-profile-close-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: none !important;
          border: none !important;
          cursor: pointer !important;
          color: #6E6256 !important;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease !important;
        }

        .luxury-profile-close-btn:hover {
          background: rgba(180, 138, 90, 0.1) !important;
          color: #B48A5A !important;
        }

        .luxury-profile-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.25rem;
          margin-top: 0.25rem;
        }

        .luxury-avatar-container {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid rgba(180, 138, 90, 0.4);
          background: rgba(255, 255, 255, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .luxury-avatar-initials {
          font-family: var(--font-serif);
          font-size: 0.9rem;
          font-weight: 600;
          color: #B48A5A;
          letter-spacing: 0.05em;
        }

        .luxury-profile-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
        }

        .luxury-profile-title {
          font-family: var(--font-serif) !important;
          font-size: 0.95rem !important;
          font-weight: 500 !important;
          color: #2F2923 !important;
          letter-spacing: 0.05em !important;
          margin: 0 !important;
          text-transform: uppercase;
        }

        .luxury-profile-subtitle {
          font-family: var(--font-sans) !important;
          font-size: 0.72rem !important;
          color: #6E6256 !important;
          margin: 0 !important;
        }

        .luxury-profile-badge {
          display: inline-block;
          font-family: var(--font-sans);
          font-size: 0.62rem;
          font-weight: 600;
          color: #B48A5A;
          background: rgba(180, 138, 90, 0.12);
          border: 1px solid rgba(180, 138, 90, 0.2);
          border-radius: 6px;
          padding: 2px 6px;
          letter-spacing: 0.05em;
          margin-top: 4px;
        }

        .luxury-profile-divider {
          width: 100%;
          height: 1px;
          background: rgba(180, 138, 90, 0.15);
          margin-bottom: 1rem;
        }

        .luxury-profile-menu {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .luxury-profile-row {
          width: 100%;
          height: 44px;
          border-radius: 12px;
          padding: 0 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          color: #5C5247 !important;
          cursor: pointer !important;
          background: transparent !important;
          border: 1px solid transparent !important;
          transition: all 300ms ease !important;
        }

        .luxury-profile-row:hover {
          background: rgba(180, 138, 90, 0.14) !important;
          border-color: rgba(180, 138, 90, 0.22) !important;
          box-shadow: 0 4px 12px rgba(180, 138, 90, 0.08) !important;
          color: #12100E !important;
          transform: translateX(6px) scale(1.02) !important;
        }

        .luxury-row-arrow {
          transition: all 300ms ease !important;
          font-family: system-ui, sans-serif;
          color: rgba(180, 138, 90, 0.7) !important;
        }

        .luxury-profile-row:hover .luxury-row-arrow {
          transform: translateX(6px) !important;
          color: #B48A5A !important;
        }

        .luxury-logout-row {
          color: #A34E36 !important;
        }

        .luxury-logout-row:hover {
          background: rgba(163, 78, 54, 0.08) !important;
          border-color: rgba(163, 78, 54, 0.2) !important;
          box-shadow: 0 4px 12px rgba(163, 78, 54, 0.06) !important;
          color: #6C2B1B !important;
          transform: translateX(6px) scale(1.02) !important;
        }

        .luxury-logout-row:hover .luxury-row-arrow {
          color: #A34E36 !important;
        }

        @media (max-width: 480px) {
          .luxury-profile-dropdown-container {
            right: 1rem !important;
            left: 1rem !important;
            width: auto !important;
          }
        }
      `}</style>
    </header>
    <AdminLoginModal isOpen={isLoginModalOpen} onClose={() => setLoginModalOpen(false)} />
    <OrderTracking isOpen={isTrackingModalOpen} onClose={() => setTrackingModalOpen(false)} />
    </>
  );
};
