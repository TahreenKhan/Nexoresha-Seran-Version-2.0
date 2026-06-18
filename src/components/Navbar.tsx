import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { AdminLoginModal } from './AdminLoginModal';
import { OrderTracking } from './OrderTracking';
import { AnnouncementBar } from './AnnouncementBar';



export const Navbar: React.FC = () => {
  const { cartCount, setCartOpen, currentRoute, navigateTo, searchQuery, setSearchQuery, isAdmin, logoutAdmin } = useApp();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [isTrackingModalOpen, setTrackingModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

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
            onClick={() => setProfileOpen(!isProfileOpen)}
            className="nav-icon-btn"
            title="Profile"
          >
            <User size={20} />
          </button>
        </div>
      </div>

      {/* Slide down Search Input */}
      {isSearchOpen && (
        <div style={{
          position: 'absolute',
          top: '81px',
          left: 0,
          right: 0,
          backgroundColor: 'var(--bg-color)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1.5rem 0',
          zIndex: 49,
          animation: 'fadeIn 0.3s ease'
        }}>
          <div className="container">
            <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '1rem' }}>
              <input 
                type="text" 
                placeholder="Search premium fragrances (e.g. Oud, Rose, Citrus)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ flex: 1, padding: '0.75rem 1rem' }}
                autoFocus
              />
              <button type="submit" className="btn-primary" style={{ padding: '0.75rem 2rem' }}>
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Profile Modal / Popover */}
      {isProfileOpen && (
        <div style={{
          position: 'absolute',
          top: '81px',
          right: '2rem',
          backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          padding: '1.5rem',
          width: '280px',
          zIndex: 49,
          boxShadow: 'var(--shadow-medium)',
          animation: 'fadeIn 0.2s ease'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h4 style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>{isAdmin ? 'MAISON ADMIN' : 'MEMBER ACCESS'}</h4>
            <button onClick={() => setProfileOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={16} />
            </button>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            {isAdmin 
              ? 'Administrator session authenticated.' 
              : 'Welcome back to the world of Nexoresha Seran.'}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {isAdmin ? (
              <>
                <button 
                  className="btn-primary" 
                  style={{ width: '100%', fontSize: '0.75rem', padding: '0.75rem' }} 
                  onClick={() => { setProfileOpen(false); navigateTo('/admin'); }}
                >
                  Admin Dashboard
                </button>
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', fontSize: '0.75rem', padding: '0.75rem' }} 
                  onClick={() => { setProfileOpen(false); navigateTo('/admin'); }}
                >
                  Settings
                </button>
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', fontSize: '0.75rem', padding: '0.75rem', borderColor: '#D32F2F', color: '#D32F2F' }} 
                  onClick={() => { setProfileOpen(false); logoutAdmin(); }}
                >
                  LOGOUT
                </button>
              </>
            ) : (
              <>
                <button 
                  className="btn-primary" 
                  style={{ width: '100%', fontSize: '0.75rem', padding: '0.75rem' }} 
                  onClick={() => { setProfileOpen(false); setLoginModalOpen(true); }}
                >
                  LOGIN
                </button>
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', fontSize: '0.75rem', padding: '0.75rem' }} 
                  onClick={() => { setProfileOpen(false); setTrackingModalOpen(true); }}
                >
                  TRACK ORDER
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="mobile-menu" style={{
          position: 'fixed',
          top: '81px',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'var(--bg-color)',
          zIndex: 48,
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          animation: 'fadeIn 0.3s ease'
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
      `}</style>
    </header>
    <AdminLoginModal isOpen={isLoginModalOpen} onClose={() => setLoginModalOpen(false)} />
    <OrderTracking isOpen={isTrackingModalOpen} onClose={() => setTrackingModalOpen(false)} />
    </>
  );
};
