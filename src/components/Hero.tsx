import React, { useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { navigateTo } = useApp();
  const sectionRef = useRef<HTMLDivElement>(null);

  const renderLetter = (char: string, key: string) => {
    return (
      <span
        key={key}
        className="animated-hover-letter"
      >
        <span className="letter-char">{char}</span>
        <span className="letter-bottle-art">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
            <rect x="42" y="10" width="16" height="12" rx="2" stroke="#C7A06C" strokeWidth="2.5" fill="rgba(252, 252, 250, 0.95)" />
            <rect x="38" y="22" width="24" height="6" stroke="#C7A06C" strokeWidth="2" fill="#C7A06C" />
            <rect x="25" y="28" width="50" height="58" rx="8" stroke="#C7A06C" strokeWidth="3" fill="rgba(252, 252, 250, 0.9)" />
            <rect x="35" y="44" width="30" height="26" rx="2" stroke="#C7A06C" strokeWidth="1.5" />
            <line x1="42" y1="52" x2="58" y2="52" stroke="#C7A06C" strokeWidth="1.5" />
            <line x1="45" y1="60" x2="55" y2="60" stroke="#C7A06C" strokeWidth="1.5" />
            <path d="M 28 65 Q 50 68 72 65" stroke="#C7A06C" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        </span>
      </span>
    );
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
      
      const x = ((clientX - left) / width) * 2 - 1;
      const y = ((clientY - top) / height) * 2 - 1;
      
      sectionRef.current.style.setProperty('--mouse-x', x.toFixed(3));
      sectionRef.current.style.setProperty('--mouse-y', y.toFixed(3));
    };

    const handleMouseLeave = () => {
      if (!sectionRef.current) return;
      sectionRef.current.style.setProperty('--mouse-x', '0');
      sectionRef.current.style.setProperty('--mouse-y', '0');
    };

    const el = sectionRef.current;
    if (el) {
      el.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (el) {
        el.removeEventListener('mousemove', handleMouseMove);
        el.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  const handleDiscoverClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('categories');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero"
      ref={sectionRef}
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

      {/* Giant Background Emblem (z-index: 1) */}
      <div 
        className="hero-emblem-container"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate3d(calc(-50% + var(--mouse-x) * 8px), calc(-50% + var(--mouse-y) * 8px), 0)',
          transition: 'transform 1s cubic-bezier(0.22, 1, 0.36, 1)',
          zIndex: 1,
          width: '450px',
          height: '450px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none'
        }}
      >
        <div className="hero-emblem-glow-wrap">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 48 46" 
            style={{ width: '100%', height: '100%' }}
          >
            <path fill="#A67C52" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0-3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z" />
          </svg>
        </div>
      </div>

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

        <div 
          style={{ 
            transform: 'translate3d(calc(var(--mouse-x) * 4px), calc(var(--mouse-y) * 4px), 0)', 
            transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)' 
          }}
        >
          <h1 
            className="hero-heading"
            style={{
              fontSize: 'calc(2.5rem + 2.5vw)',
              lineHeight: '1.1',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-serif)',
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              rowGap: '0.5rem',
              columnGap: '0.45em'
            }}
          >
            <span style={{ display: 'inline-flex' }}>
              {"NEXORESHA".split("").map((char, index) => renderLetter(char, `w1-${index}`))}
            </span>
            <span style={{ display: 'inline-flex' }}>
              {"SERAN".split("").map((char, index) => renderLetter(char, `w2-${index}`))}
            </span>
          </h1>
        </div>

        <div 
          style={{ 
            transform: 'translate3d(calc(var(--mouse-x) * 2px), calc(var(--mouse-y) * 2px), 0)', 
            transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
            marginTop: '-0.5rem'
          }}
        >
          <h2 
            className="hero-subtitle"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'calc(1.2rem + 0.5vw)',
              fontStyle: 'italic',
              color: '#2D2D2D',
              fontWeight: 300
            }}
          >
            Crafted For The Unforgettable
          </h2>
        </div>

        <p 
          className="hero-description"
          style={{
            fontSize: '1rem',
            color: '#2D2D2D',
            lineHeight: '1.8',
            maxWidth: '550px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            textShadow: '0 1px 4px rgba(252, 252, 250, 0.8)'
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
            style={{ minWidth: '220px' }}
          >
            Shop Collection <span className="btn-arrow">→</span>
          </button>
          
          <button 
            onClick={handleDiscoverClick}
            className="hero-btn-secondary"
            style={{ minWidth: '220px' }}
          >
            Discover Fragrances <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>

      <style>{`
        #hero {
          --mouse-x: 0;
          --mouse-y: 0;
        }

        .hero-heading {
          filter: drop-shadow(0 4px 18px rgba(0, 0, 0, 0.08));
          will-change: transform, opacity, filter;
        }

        .animated-hover-letter {
          position: relative;
          display: inline-block;
          perspective: 1000px;
          margin: 0 0.02em;
        }

        .letter-char {
          display: inline-block;
          transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          transform-origin: bottom center;
          will-change: transform, opacity;
          background: linear-gradient(
            to right,
            #2D2D2D 0%,
            #2D2D2D 35%,
            #C7A06C 50%,
            #2D2D2D 65%,
            #2D2D2D 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: luxuryReveal 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards, goldSweep 10s ease infinite;
        }

        .letter-bottle-art {
          position: absolute;
          top: 0;
          left: 50%;
          width: 1.1em;
          height: 1.1em;
          margin-left: -0.55em;
          margin-top: -0.05em;
          opacity: 0;
          transform: translateY(15px) scale(0.1) rotate(-10deg);
          transition: all 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          pointer-events: none;
        }

        .animated-hover-letter:hover .letter-char {
          opacity: 0;
          transform: translateY(-25px) scale(0.1) rotate(15deg);
        }

        .animated-hover-letter:hover .letter-bottle-art {
          opacity: 1;
          transform: translateY(0) scale(1.15) rotate(0deg);
        }

        @keyframes luxuryReveal {
          0% {
            opacity: 0;
            filter: blur(8px) drop-shadow(0 4px 18px rgba(0, 0, 0, 0.08));
            letter-spacing: 18px;
          }
          100% {
            opacity: 1;
            filter: blur(0) drop-shadow(0 4px 18px rgba(0, 0, 0, 0.08));
            letter-spacing: 0.1em;
          }
        }

        @keyframes goldSweep {
          0% {
            background-position: -100% 0;
          }
          20% {
            background-position: 100% 0;
          }
          100% {
            background-position: 100% 0;
          }
        }

        .hero-subtitle {
          opacity: 0;
          transform: translateY(15px);
          animation: subtitleReveal 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: 0.8s;
          text-shadow: 0 2px 10px rgba(0,0,0,0.05);
          will-change: transform, opacity;
        }

        @keyframes subtitleReveal {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-description {
          opacity: 0;
          animation: fadeInDescription 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: 1.2s;
          will-change: opacity;
        }

        @keyframes fadeInDescription {
          to {
            opacity: 1;
          }
        }

        .hero-emblem-glow-wrap {
          width: 100%;
          height: 100%;
          opacity: 0.05;
          animation: emblemGlow 6s ease-in-out infinite;
          will-change: filter, opacity;
        }

        @keyframes emblemGlow {
          0% {
            filter: brightness(100%);
            opacity: 0.05;
          }
          50% {
            filter: brightness(108%);
            opacity: 0.075;
          }
          100% {
            filter: brightness(100%);
            opacity: 0.05;
          }
        }

        .hero-btn-primary, .hero-btn-secondary {
          background-color: #FCFCFA !important;
          color: #2D2D2D !important;
          border: 1.5px solid rgba(166, 124, 82, 0.8) !important;
          padding: 1.1rem 2.2rem !important;
          font-size: 0.8rem !important;
          font-weight: 500 !important;
          text-transform: uppercase !important;
          letter-spacing: 0.22em !important;
          cursor: pointer !important;
          border-radius: 16px !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          box-shadow: 0 4px 15px rgba(166, 124, 82, 0.05) !important;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1) !important;
        }

        .hero-btn-secondary {
          background-color: rgba(252, 252, 250, 0.85) !important;
          border: 1.5px solid rgba(166, 124, 82, 0.45) !important;
          box-shadow: 0 4px 15px rgba(166, 124, 82, 0.02) !important;
        }

        .hero-btn-primary:hover {
          color: #A67C52 !important;
          border-color: rgba(166, 124, 82, 1) !important;
          transform: translateY(-4px) scale(1.02) !important;
          box-shadow: 0 12px 30px rgba(166, 124, 82, 0.22), 0 0 15px rgba(197, 168, 128, 0.15), inset 0 0 10px rgba(197, 168, 128, 0.15) !important;
        }

        .hero-btn-secondary:hover {
          color: #A67C52 !important;
          border-color: rgba(166, 124, 82, 0.9) !important;
          background-color: rgba(252, 252, 250, 0.98) !important;
          transform: translateY(-4px) scale(1.02) !important;
          box-shadow: 0 12px 30px rgba(166, 124, 82, 0.18), 0 0 15px rgba(197, 168, 128, 0.12), inset 0 0 10px rgba(197, 168, 128, 0.1) !important;
        }

        .btn-arrow {
          margin-left: 8px;
          display: inline-block;
          font-family: system-ui, -apple-system, sans-serif;
          font-weight: 300;
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .hero-btn-primary:hover .btn-arrow,
        .hero-btn-secondary:hover .btn-arrow {
          transform: translateX(5px);
        }
      `}</style>
    </section>
  );
};
