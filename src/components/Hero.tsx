import React from 'react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { navigateTo } = useApp();

  const handleDiscoverClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('categories');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero"
      style={{
        height: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      {/* Background Video (z-index: 0) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0
        }}
      >
        <source src="/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Luxury Overlay (z-index: 1) */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(252, 252, 250, 0.15)',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      />

      {/* Hero content container (z-index: 2) */}
      <div 
        className="container animate-fade-in" 
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '850px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem'
        }}
      >
        <span 
          style={{
            fontSize: '0.85rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--accent-color)',
            fontWeight: 600,
            display: 'block'
          }}
        >
          THE ART OF EXTRAORDINARY ESSENCE
        </span>

        <h1 
          style={{
            fontSize: 'calc(2.5rem + 2.5vw)',
            lineHeight: '1.1',
            color: '#2D2D2D',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontFamily: 'var(--font-serif)'
          }}
        >
          NEXORESHA SERAN
        </h1>

        <h2 
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'calc(1.2rem + 0.5vw)',
            fontStyle: 'italic',
            color: '#2D2D2D',
            fontWeight: 300,
            marginTop: '-0.5rem'
          }}
        >
          Crafted For The Unforgettable
        </h2>

        <p 
          style={{
            fontSize: '1rem',
            color: '#2D2D2D', // fully readable primary text color
            lineHeight: '1.8',
            maxWidth: '550px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            textShadow: '0 1px 4px rgba(252, 252, 250, 0.8)' // micro subtle contrast boost
          }}
        >
          Luxury fragrances that define presence, elegance and identity.
        </p>

        {/* Buttons */}
        <div 
          style={{
            display: 'flex',
            gap: '1.25rem',
            marginTop: '1.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}
          className="hero-buttons"
        >
          <button 
            onClick={() => navigateTo('/products')}
            className="hero-btn-primary"
            style={{ minWidth: '200px' }}
          >
            Shop Collection
          </button>
          
          <button 
            onClick={handleDiscoverClick}
            className="hero-btn-secondary"
            style={{ minWidth: '200px' }}
          >
            Discover Fragrances
          </button>
        </div>
      </div>

      <style>{`
        .hero-btn-primary, .hero-btn-secondary {
          background-color: #FCFCFA !important;
          color: #2D2D2D !important;
          border: 1px solid #E2E2DD !important;
          padding: 1rem 2.5rem !important;
          font-size: 0.8rem !important;
          font-weight: 500 !important;
          text-transform: uppercase !important;
          letter-spacing: 0.15em !important;
          cursor: pointer !important;
          transition: all 0.4s ease !important;
        }
        .hero-btn-primary:hover, .hero-btn-secondary:hover {
          color: #A67C52 !important;
          border-color: #A67C52 !important;
          transform: translateY(-2px) !important;
        }
      `}</style>
    </section>
  );
};
