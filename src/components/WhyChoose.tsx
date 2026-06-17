import React from 'react';
import { Sparkles, Clock, Gift, Globe } from 'lucide-react';

export const WhyChoose: React.FC = () => {
  const usps = [
    {
      icon: <Sparkles size={28} strokeWidth={1} />,
      title: "Premium Ingredients",
      description: "We source rare, natural raw materials worldwide—from Cambodian Oud wood to Bulgarian damask rose essences."
    },
    {
      icon: <Clock size={28} strokeWidth={1} />,
      title: "Long Lasting Performance",
      description: "With high oil concentrations (Extrait de Parfum), our scents linger elegantly on skin for over 12 hours."
    },
    {
      icon: <Gift size={28} strokeWidth={1} />,
      title: "Luxury Packaging",
      description: "Each bottle rests inside a hand-crafted soft-linen box lined with silk fabric, secured by wax seals."
    },
    {
      icon: <Globe size={28} strokeWidth={1} />,
      title: "Worldwide Delivery",
      description: "Our secure temperature-controlled white-glove shipping delivers your fragrances anywhere globally."
    }
  ];

  return (
    <section 
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#2D2D2D', // Luxury Dark Background
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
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
            color: '#A67C52', // Accent color
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            fontWeight: 600
          }}>
            THE SERAN DIFFERENCE
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            color: '#FCFCFA', // Light Heading
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Why Choose Seran
          </h2>
          <p style={{
            fontSize: '0.95rem',
            color: 'rgba(252, 252, 250, 0.75)', // Light Subheading
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            Crafting presence and luxury through rigorous artisanal standards.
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
                backgroundColor: '#353535', // Dark Card Background
                border: '1px solid rgba(255, 255, 255, 0.08)', // Subdued Dark Border
                padding: '2.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
                height: '100%'
              }}
              className="usp-card-dark"
            >
              {/* Icon Container */}
              <div style={{
                color: '#A67C52', // Accent icon
                backgroundColor: '#2D2D2D', // Contrasting card icon bg
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                alignSelf: 'flex-start'
              }}>
                {usp.icon}
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.3rem',
                color: '#FCFCFA', // Card Title
                letterSpacing: '0.02em'
              }}>
                {usp.title}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: '0.85rem',
                color: 'rgba(252, 252, 250, 0.75)', // Card Text
                lineHeight: '1.7'
              }}>
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .usp-card-dark {
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
        }
        .usp-card-dark:hover {
          border-color: #A67C52 !important;
          transform: translateY(-5px) !important;
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.25) !important;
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
