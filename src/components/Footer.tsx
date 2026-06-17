import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();

  const handleNavClick = (sectionId: string) => {
    navigateTo('/');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <footer style={{
      backgroundColor: '#1F1F1F', // Rich Luxury Dark Background
      color: '#FCFCFA',
      padding: '5rem 0 2rem 0',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)' // Subtle Top Border
    }}>
      <div className="container">
        {/* Footer Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
          gap: '4rem',
          marginBottom: '4rem'
        }} className="footer-grid">
          {/* Column 1: Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.5rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#FCFCFA'
            }}>
              NEXORESHA SERAN
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: 'rgba(252, 252, 250, 0.65)', // Muted Text
              lineHeight: '1.8',
              maxWidth: '320px'
            }}>
              A premium, luxury fragrance boutique focused on designing signature oud collections and bespoke perfumes that define presence, elegance, and identity.
            </p>
          </div>

          {/* Column 2: Shop Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#FCFCFA'
            }}>
              Shop Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} className="footer-links">
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }}>Home</a>
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('/products'); }}>All Perfumes</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('reviews'); }}>Customer Reviews</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Contact Us</a>
            </div>
          </div>

          {/* Column 3: Collections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#FCFCFA'
            }}>
              Collections
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }} className="footer-links">
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('categories'); }}>Men's Collection</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('categories'); }}>Women's Collection</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('categories'); }}>Oud Collection</a>
              <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('categories'); }}>Signature Collection</a>
            </div>
          </div>

          {/* Column 4: Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#FCFCFA'
            }}>
              Contact Details
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: 'rgba(252, 252, 250, 0.65)', lineHeight: '1.6' }}>
              <p>
                <strong style={{ color: '#FCFCFA' }}>Boutique Address:</strong><br />
                12 Rue de la Paix, Paris, France
              </p>
              <p>
                <strong style={{ color: '#FCFCFA' }}>Email:</strong> concierge@nexoreshaseran.com
              </p>
              <p>
                <strong style={{ color: '#FCFCFA' }}>WhatsApp Concierge:</strong> +33 1 42 68 53 00
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr style={{ border: 'none', borderTop: '1px solid rgba(255, 255, 255, 0.08)', marginBottom: '2rem' }} />

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.75rem',
          color: 'rgba(252, 252, 250, 0.65)', // Muted Text
          textTransform: 'uppercase',
          letterSpacing: '0.08em'
        }} className="footer-bottom">
          <p>© 2026 Nexoresha Seran. All Rights Reserved.</p>
          <p style={{ display: 'flex', gap: '1rem' }}>
            <span>Powered by Nexoresha Technologies</span>
          </p>
        </div>
      </div>

      <style>{`
        .footer-links a {
          font-size: 0.85rem;
          color: #FCFCFA; /* Light Links */
          text-decoration: none;
          transition: var(--transition-medium);
        }
        .footer-links a:hover {
          color: #A67C52; /* Gold Hover */
          transform: translateX(3px);
        }
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
};
