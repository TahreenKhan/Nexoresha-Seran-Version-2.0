import React, { useState } from 'react';
import { Sparkles, Clock, Gift, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';
import { motion } from 'framer-motion';

interface ActiveFocusCardProps {
  usp: {
    icon: React.ReactNode;
    title: string;
    description: string;
  };
  index: number;
}

const ActiveFocusCard: React.FC<ActiveFocusCardProps> = ({ usp, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const numbers = ["01", "02", "03", "04"];
  const extraContent = [
    ["Bulgarian Rose", "Cambodian Oud", "Italian Bergamot"],
    ["12+ Hours", "Extrait de Parfum", "High Oil Concentration"],
    ["Handcrafted Box", "Soft Linen Interior", "Wax Seal Finish"],
    ["Temperature Controlled", "White Glove Shipping", "Global Concierge Support"]
  ];

  const cardNumber = numbers[index % numbers.length];
  const cardExtraInfo = extraContent[index % extraContent.length];

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        backgroundColor: isHovered 
          ? 'rgba(255, 255, 255, 0.85)'
          : 'rgba(252, 248, 242, 0.65)',
        border: isHovered
          ? '1px solid #B9915F'
          : '1px solid var(--border-color)',
        borderRadius: '22px',
        padding: '2.5rem 2rem 2rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        height: '380px',
        overflow: 'hidden',
        cursor: 'default',
        boxShadow: isHovered 
          ? '0 20px 45px rgba(58, 46, 37, 0.12)' 
          : '0 10px 30px rgba(58, 46, 37, 0.04)',
        transform: `perspective(1000px) translateY(${isHovered ? -10 : 0}px) scale(${isHovered ? 1.04 : 1})`,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s ease, border-color 0.4s ease'
      }}
      className="usp-card-luxury"
    >
      {/* Animated Top border sweep line */}
      <motion.div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '2px',
          backgroundColor: '#B9915F',
          width: '0%',
          zIndex: 5
        }}
        animate={{ width: isHovered ? '100%' : '0%' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Fine Paper-Grain Tactile Texture (4% opacity) */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.04,
          backgroundImage: 'radial-gradient(circle, #B9915F 1px, transparent 1px)',
          backgroundSize: '16px 16px',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* Luxury Gold Numbering (Top Right Corner) */}
      <span
        style={{
          position: 'absolute',
          top: '2rem',
          right: '2rem',
          fontFamily: 'var(--font-serif)',
          fontSize: '1rem',
          color: '#B9915F',
          fontWeight: 500,
          fontStyle: 'italic',
          opacity: 0.65,
          zIndex: 2
        }}
      >
        {cardNumber}
      </span>

      {/* Icon Container with Scale & Glow */}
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
        boxShadow: isHovered 
          ? '0 0 20px rgba(185, 145, 95, 0.22), var(--shadow-subtle)' 
          : 'var(--shadow-subtle)',
        transform: `scale(${isHovered ? 1.08 : 1})`,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
        zIndex: 2
      }}>
        {usp.icon}
      </div>

      {/* Title with slight lift */}
      <h3 style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '1.3rem',
        color: 'var(--text-primary)',
        letterSpacing: '0.02em',
        transform: `translateY(${isHovered ? -2 : 0}px)`,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        zIndex: 2,
        margin: 0
      }}>
        {usp.title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: '0.85rem',
        color: 'var(--text-muted)',
        lineHeight: '1.7',
        zIndex: 2,
        margin: 0
      }}>
        {usp.description}
      </p>

      {/* Extra Content Reveal Strip */}
      <div style={{
        marginTop: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        zIndex: 2
      }}>
        {/* Separator line */}
        <motion.div 
          style={{
            height: '1px',
            backgroundColor: 'rgba(185, 145, 95, 0.15)',
            width: '100%'
          }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Reveal Strip details */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: isHovered ? 'auto' : 0,
            opacity: isHovered ? 1 : 0
          }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            overflow: 'hidden',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem 0.75rem',
            justifyContent: 'center',
            alignItems: 'center',
            padding: isHovered ? '0.75rem' : '0rem 0.75rem',
            backgroundColor: 'rgba(252, 248, 242, 0.55)',
            borderRadius: '10px',
            border: '1px solid rgba(185, 145, 95, 0.08)'
          }}
        >
          {cardExtraInfo.map((info, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span style={{ color: '#B9915F', fontSize: '0.6rem' }}>•</span>}
              <span style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                fontWeight: 500,
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap'
              }}>
                {info}
              </span>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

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
        padding: '7.5rem 0 3rem 0',
        backgroundColor: '#E9DFD0',
        borderBottom: '1px solid rgba(185, 145, 95, 0.25)'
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
          <SectionHeader 
            align="center" 
            eyebrow={tagline} 
            title={title} 
            description={description} 
          />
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
            <ActiveFocusCard key={idx} usp={usp} index={idx} />
          ))}
        </div>
      </div>

      <style>{`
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
