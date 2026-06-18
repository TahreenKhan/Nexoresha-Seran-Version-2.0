import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';

export const BrandStory: React.FC = () => {
  const { homepageContent } = useApp();
  const { title, subtitle, description, mainQuote, author, image1, image2 } = homepageContent.brandStory;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } 
    }
  };

  const titleWordVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } 
    }
  };

  const titleWords = title.split(' ');

  return (
    <section
      id="brand-story"
      style={{
        padding: '8.5rem 0',
        backgroundColor: '#F2ECE2',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '6rem',
            alignItems: 'center'
          }}
          className="brand-story-grid"
        >
          {/* LEFT SIDE: Visual Parallax Image Stack */}
          <div 
            style={{
              position: 'relative',
              height: '560px',
              display: 'flex',
              alignItems: 'center'
            }}
            className="brand-story-images"
          >
            {/* Main Picture Frame (Slow Float) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
              style={{
                width: '72%',
                height: '420px',
                border: '1px solid #E3D5C4',
                padding: '0.75rem',
                backgroundColor: '#FCF8F2',
                boxShadow: '0 20px 40px rgba(58, 46, 37, 0.06)',
                zIndex: 2,
                position: 'relative',
                borderRadius: '8px'
              }}
            >
              <img
                src={image1}
                alt="Maison craftsmanship"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
              />

              {/* Floating Heritage Badge 1 (Since 2012) */}
              <motion.div 
                className="frosted-heritage-badge"
                style={{
                  position: 'absolute',
                  top: '-20px',
                  left: '-20px',
                }}
                whileHover={{ scale: 1.04 }}
              >
                <span style={{ fontSize: '0.65rem', color: '#B9915F', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>SINCE 2012</span>
                <span style={{ fontSize: '0.75rem', color: '#3A2E25', fontFamily: 'var(--font-serif)', fontStyle: 'italic', marginTop: '0.15rem' }}>Crafting Liquid Emotions</span>
              </motion.div>
            </motion.div>

            {/* Secondary Floating Frame (Offset Parallax Float) */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
              style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                width: '50%',
                height: '260px',
                border: '1px solid #E3D5C4',
                padding: '0.5rem',
                backgroundColor: '#FCF8F2',
                boxShadow: '0 15px 35px rgba(58, 46, 37, 0.08)',
                zIndex: 3,
                borderRadius: '8px'
              }}
              className="story-floating-img"
            >
              <img
                src={image2}
                alt="Luxury fragrance notes"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
              />

              {/* Floating Heritage Badge 2 (Artisan Crafted) */}
              <motion.div 
                className="frosted-heritage-badge"
                style={{
                  position: 'absolute',
                  bottom: '-20px',
                  right: '20px',
                }}
                whileHover={{ scale: 1.04 }}
              >
                <span style={{ fontSize: '0.65rem', color: '#B9915F', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}>PARIS INSPIRED</span>
                <span style={{ fontSize: '0.75rem', color: '#3A2E25', fontFamily: 'var(--font-serif)', fontStyle: 'italic', marginTop: '0.15rem' }}>Artisan Crafted</span>
              </motion.div>
            </motion.div>
            
            {/* Decorative Gold Backdrop Box (Slowest Float) */}
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
              style={{
                position: 'absolute',
                top: '40px',
                left: '40px',
                width: '60%',
                height: '380px',
                backgroundColor: '#E9DFD0',
                zIndex: 1,
                opacity: 0.45,
                borderRadius: '8px'
              }} 
            />
          </div>

          {/* RIGHT SIDE: Editorial Text Profile */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span style={{
                fontSize: '0.75rem',
                color: '#B9915F',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                fontWeight: 600
              }}>
                {subtitle}
              </span>
              <h2 
                className="shimmer-headline"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.5rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  lineHeight: '1.2',
                  display: 'flex',
                  flexWrap: 'wrap'
                }}
              >
                {titleWords.map((word, i) => (
                  <motion.span 
                    key={i} 
                    variants={titleWordVariants}
                    style={{ display: 'inline-block', marginRight: '0.3em' }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h2>
            </motion.div>

            <motion.p 
              variants={itemVariants}
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-muted)',
                lineHeight: '1.8',
                whiteSpace: 'pre-line',
                margin: 0
              }}
            >
              {description}
            </motion.p>

            {/* Brand Heritage Statistics Panel */}
            <motion.div 
              variants={itemVariants}
              style={{
                display: 'flex',
                borderTop: '1px solid rgba(185, 145, 95, 0.2)',
                borderBottom: '1px solid rgba(185, 145, 95, 0.2)',
                padding: '1.5rem 0',
                alignItems: 'stretch',
                justifyContent: 'space-between',
                marginTop: '0.5rem',
                marginBottom: '0.5rem'
              }}
            >
              <div className="luxury-stat-item">
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#B9915F', fontWeight: 500 }}>12+</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>Years of Craftsmanship</span>
              </div>
              <div style={{ width: '1px', backgroundColor: 'rgba(185, 145, 95, 0.2)' }} />
              <div className="luxury-stat-item">
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#B9915F', fontWeight: 500 }}>50+</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>Signature Creations</span>
              </div>
              <div style={{ width: '1px', backgroundColor: 'rgba(185, 145, 95, 0.2)' }} />
              <div className="luxury-stat-item">
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: '#B9915F', fontWeight: 500 }}>30+</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>Countries Inspired</span>
              </div>
            </motion.div>

            {/* Manifesto Quote Card */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ 
                scale: 1.01, 
                boxShadow: "0 15px 35px rgba(185, 145, 95, 0.10)", 
                borderColor: "#B9915F" 
              }}
              style={{
                border: '1px solid #E3D5C4',
                borderLeft: '4px solid #B9915F',
                borderRadius: '8px',
                padding: '1.75rem',
                backgroundColor: 'rgba(252, 248, 242, 0.65)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                boxShadow: '0 8px 25px rgba(58, 46, 37, 0.03)',
                transition: 'border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.2rem',
                color: 'var(--text-primary)',
                lineHeight: '1.6',
                margin: 0
              }}>
                "{mainQuote}"
              </p>
              <span style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#B9915F',
                fontWeight: 600
              }}>
                — {author}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .brand-story-grid {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
          .brand-story-images {
            height: 480px !important;
            justify-content: center !important;
          }
          .brand-story-images > div:first-child {
            width: 80% !important;
          }
          .story-floating-img {
            width: 45% !important;
            bottom: -20px !important;
            right: 5% !important;
          }
        }
      `}</style>
    </section>
  );
};
