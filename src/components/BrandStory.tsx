import React from 'react';
import { useApp } from '../context/AppContext';

export const BrandStory: React.FC = () => {
  const { homepageContent } = useApp();
  const { title, subtitle, description, mainQuote, author, image1, image2 } = homepageContent.brandStory;

  return (
    <section
      id="brand-story"
      style={{
        padding: '8.5rem 0',
        backgroundColor: '#FCFCFA',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '6rem',
            alignItems: 'center'
          }}
          className="brand-story-grid"
        >
          {/* Images Visual Stack */}
          <div 
            style={{
              position: 'relative',
              height: '540px',
              display: 'flex',
              alignItems: 'center'
            }}
            className="brand-story-images"
          >
            {/* Main Picture Frame */}
            <div
              style={{
                width: '70%',
                height: '420px',
                border: '1px solid #A67C52',
                padding: '0.75rem',
                backgroundColor: '#FFFFFF',
                boxShadow: 'var(--shadow-medium)',
                zIndex: 2,
                position: 'relative'
              }}
            >
              <img
                src={image1}
                alt="Maison craftsmanship"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>

            {/* Secondary Floating Frame */}
            <div
              style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                width: '50%',
                height: '260px',
                border: '1px solid #E2E2DD',
                padding: '0.5rem',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                zIndex: 3
              }}
              className="story-floating-img"
            >
              <img
                src={image2}
                alt="Luxury fragrance notes"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            
            {/* Decorative Gold Backdrop Box */}
            <div style={{
              position: 'absolute',
              top: '40px',
              left: '40px',
              width: '60%',
              height: '380px',
              backgroundColor: '#EAE6DF',
              zIndex: 1,
              opacity: 0.5
            }} />
          </div>

          {/* Editorial Texts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <span style={{
                fontSize: '0.8rem',
                color: 'var(--accent-color)',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                fontWeight: 600
              }}>
                {subtitle}
              </span>
              <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.5rem',
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                lineHeight: '1.2'
              }}>
                {title}
              </h2>
            </div>

            <p style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              lineHeight: '1.8',
              whiteSpace: 'pre-line'
            }}>
              {description}
            </p>

            {/* Quote block */}
            <div style={{
              borderLeft: '2px solid var(--accent-color)',
              paddingLeft: '1.5rem',
              marginTop: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              <p style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.25rem',
                color: 'var(--text-primary)',
                lineHeight: '1.5'
              }}>
                "{mainQuote}"
              </p>
              <span style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--accent-color)',
                fontWeight: 500
              }}>
                — {author}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .brand-story-grid {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
          .brand-story-images {
            height: 460px !important;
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
