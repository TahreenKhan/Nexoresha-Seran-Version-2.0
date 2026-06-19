import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { navigateTo, homepageContent } = useApp();
  const { footerContent, contactInfo } = homepageContent;

  const handleNavClick = (sectionId: string) => {
    navigateTo('/');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      color: 'var(--text-primary)',
      padding: '5rem 0 2rem 0',
      borderTop: '1px solid var(--border-color)'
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
              color: 'var(--text-primary)'
            }}>
              NEXORESHA SERAN
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              lineHeight: '1.8',
              maxWidth: '320px'
            }}>
              {footerContent.aboutText}
            </p>
            
            {/* Clickable Social Media Icons */}
            {homepageContent.socialMedia && (
              <div className="luxury-social-icons">
                {homepageContent.socialMedia.whatsappEnabled && homepageContent.socialMedia.whatsappUrl && (
                  <a 
                    href={homepageContent.socialMedia.whatsappUrl.startsWith('http') ? homepageContent.socialMedia.whatsappUrl : `https://wa.me/${homepageContent.socialMedia.whatsappUrl.replace(/[^0-9]/g, '')}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="luxury-social-btn"
                    title="WhatsApp Concierge"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.457 5.709 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                )}
                {homepageContent.socialMedia.instagramEnabled && homepageContent.socialMedia.instagramUrl && (
                  <a 
                    href={homepageContent.socialMedia.instagramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="luxury-social-btn"
                    title="Instagram"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </a>
                )}
                {homepageContent.socialMedia.youtubeEnabled && homepageContent.socialMedia.youtubeUrl && (
                  <a 
                    href={homepageContent.socialMedia.youtubeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="luxury-social-btn"
                    title="YouTube"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25a29 29 0 0 0-.46-5.33z"/>
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Shop Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--text-primary)'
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
              color: 'var(--text-primary)'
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
              color: 'var(--text-primary)'
            }}>
              Contact Details
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              <p>
                <strong style={{ color: 'var(--text-primary)' }}>Boutique Address:</strong><br />
                {contactInfo.address}
              </p>
              <p>
                <strong style={{ color: 'var(--text-primary)' }}>Email:</strong> {contactInfo.email}
              </p>
              <p>
                <strong style={{ color: 'var(--text-primary)' }}>WhatsApp Concierge:</strong>{' '}
                {homepageContent.socialMedia?.whatsappUrl ? (
                  <a 
                    href={homepageContent.socialMedia.whatsappUrl.startsWith('http') ? homepageContent.socialMedia.whatsappUrl : `https://wa.me/${homepageContent.socialMedia.whatsappUrl.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    {contactInfo.phone}
                  </a>
                ) : (
                  contactInfo.phone
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', marginBottom: '2rem' }} />

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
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
          color: var(--text-muted);
          text-decoration: none;
          transition: var(--transition-medium);
        }
        .footer-links a:hover {
          color: var(--accent-color);
          transform: translateX(3px);
        }
        .luxury-social-icons {
          display: flex;
          gap: 16px;
          margin-top: 1rem;
        }
        .luxury-social-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: #FCF8F2;
          border: 1px solid rgba(180, 138, 90, 0.35);
          color: #6E6256;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
          text-decoration: none;
          box-shadow: 0 4px 10px rgba(58, 46, 37, 0.03);
        }
        .luxury-social-btn:hover {
          color: #B48A5A;
          border-color: #B48A5A;
          transform: translateY(-4px) scale(1.08);
          box-shadow: 0 10px 20px rgba(180, 138, 90, 0.18), 0 0 12px rgba(180, 138, 90, 0.12);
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
