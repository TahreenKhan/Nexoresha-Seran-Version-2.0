import React from 'react';
import { Sparkles, Clock, Gift, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WhyChoose: React.FC = () => {
  const { homepageContent } = useApp();
  const { tagline, title, description, cards } = homepageContent.whyChoose;

  const icons = [
    <Sparkles size={28} strokeWidth={1} />,
    <Clock size={28} strokeWidth={1} />,
    <Gift size={28} strokeWidth={1} />,
    <Globe size={28} strokeWidth={1} />
  ];

  const usps = cards.map((card, idx) => ({
    icon: icons[idx % icons.length],
    title: card.title,
    description: card.description
  }));

  return (
    <section 
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#E9DFD0',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '4.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <span style={{
            fontSize: '0.8rem',
            color: 'var(--accent-color)',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontWeight: 600
          }}>
            {tagline}
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {title}
          </h2>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            {description}
          </p>
        </div>

        {/* Cards Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem'
          }}
          className="usp-grid"
        >
          {usps.map((usp, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                padding: '2.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                height: '100%'
              }}
              className="usp-card-light"
            >
              {/* Icon Container */}
              <div style={{
                color: 'var(--accent-color)',
                backgroundColor: '#FFFFFF',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                alignSelf: 'flex-start',
                boxShadow: 'var(--shadow-subtle)'
              }}>
                {usp.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.3rem',
                color: 'var(--text-primary)',
                letterSpacing: '0.02em'
              }}>
                {usp.title}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                lineHeight: '1.7'
              }}>
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .usp-card-light {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .usp-card-light:hover {
          border-color: var(--accent-color) !important;
          transform: translateY(-5px) !important;
          box-shadow: 0 15px 30px rgba(47, 41, 35, 0.05) !important;
        }
        @media (max-width: 992px) {
          .usp-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 576px) {
          .usp-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
