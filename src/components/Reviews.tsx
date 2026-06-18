import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Pin } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { motion } from 'framer-motion';

export const Reviews: React.FC = () => {
  const { reviews, addReview, homepageContent } = useApp();
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      alert('Please fill out all fields.');
      return;
    }
    
    addReview({ name, rating, text });
    setName('');
    setRating(5);
    setText('');
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section 
      id="reviews" 
      style={{
        padding: '5.5rem 0 6rem 0',
        backgroundColor: '#E9DFD0',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <SectionHeader 
            align="center" 
            eyebrow={homepageContent.reviewsHeader.tagline} 
            title={homepageContent.reviewsHeader.title} 
            description={homepageContent.reviewsHeader.description} 
          />
        </div>

        {/* Review Cards Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
            marginBottom: '3.5rem'
          }}
          className="reviews-grid"
        >
          {reviews
            .filter((r) => r.status === 'approved')
            .sort((a, b) => {
              if (a.isPinned && !b.isPinned) return -1;
              if (!a.isPinned && b.isPinned) return 1;
              return new Date(b.date).getTime() - new Date(a.date).getTime();
            })
            .map((rev) => (
            <div
              key={rev.id}
              style={{
                backgroundColor: 'var(--card-bg)',
                border: rev.isPinned ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                position: 'relative',
                boxShadow: 'var(--shadow-subtle)'
              }}
              className="review-card-light"
            >
              {rev.isPinned && (
                <div style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  color: 'var(--accent-color)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase'
                }}>
                  <Pin size={10} style={{ transform: 'rotate(45deg)' }} />
                  <span>PINNED</span>
                </div>
              )}

              {/* Star Rating */}
              <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--accent-color)' }} className="review-stars-wrap">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < rev.rating ? 'var(--accent-color)' : 'none'} 
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                lineHeight: '1.8',
                fontStyle: 'italic'
              }}>
                "{rev.text}"
              </p>

              {/* Client metadata */}
              <div style={{
                marginTop: 'auto',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)'
                }}>
                  {rev.name}
                </span>
                <span style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)'
                }}>
                  {rev.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Share Your Experience Form Box */}
        <motion.div 
          whileHover={{ 
            y: -6, 
            boxShadow: "0 40px 80px rgba(58, 46, 37, 0.12)", 
            borderColor: "rgba(185, 145, 95, 0.3)" 
          }}
          style={{
            maxWidth: '650px',
            margin: '0 auto',
            backgroundColor: 'rgba(252, 248, 242, 0.75)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(185, 145, 95, 0.2)',
            borderRadius: '28px',
            padding: '3.5rem 3rem',
            boxShadow: '0 30px 60px rgba(58, 46, 37, 0.08)',
            position: 'relative',
            overflow: 'hidden',
            transition: 'border-color 0.4s ease, box-shadow 0.4s ease'
          }}
          className="review-form-box"
        >
          {/* Subtle Tactile Texture Overlay (3% opacity) */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: 0.03,
              backgroundImage: 'radial-gradient(circle, #B9915F 1px, transparent 1px)',
              backgroundSize: '16px 16px',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          <div style={{ textAlign: 'center', marginBottom: '2.5rem', position: 'relative', zIndex: 2 }}>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.65rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              margin: 0
            }}>
              Share Your Experience
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginTop: '0.6rem',
              lineHeight: 1.5,
              margin: 0
            }}>
              Your feedback helps us continue crafting premium, unforgettable products.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', zIndex: 2 }}>
            {/* Input Name */}
            <div>
              <label htmlFor="rev-name" style={{ color: 'var(--text-muted)' }}>Full Name</label>
              <input 
                id="rev-name"
                type="text" 
                placeholder="e.g. Isabella Mercer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="luxury-input"
                style={{ width: '100%' }}
                required
              />
            </div>

            {/* Rating Star Selection */}
            <div>
              <label style={{ color: 'var(--text-muted)' }}>Select Rating</label>
              <div style={{ display: 'flex', gap: '0.25rem', margin: '0.5rem 0' }}>
                {Array.from({ length: 5 }).map((_, i) => {
                  const starVal = i + 1;
                  const isActive = (hoverRating !== null ? starVal <= hoverRating : starVal <= rating);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(starVal)}
                      onMouseEnter={() => setHoverRating(starVal)}
                      onMouseLeave={() => setHoverRating(null)}
                      className="star-btn"
                    >
                      <Star 
                        size={22}
                        fill={isActive ? '#B9915F' : 'none'}
                        stroke={isActive ? '#B9915F' : '#B9915F'}
                        strokeWidth={1.5}
                        style={{
                          filter: isActive ? 'drop-shadow(0 0 4px rgba(185, 145, 95, 0.25))' : 'none'
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Review Text */}
            <div>
              <label htmlFor="rev-text" style={{ color: 'var(--text-muted)' }}>Your Review</label>
              <textarea 
                id="rev-text"
                rows={4}
                placeholder="Write your fragrance thoughts here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="luxury-input"
                style={{ width: '100%', resize: 'vertical' }}
                required
              />
            </div>

            {/* Submission alert */}
            {submitted && (
              <div style={{
                color: 'var(--accent-color)',
                backgroundColor: 'rgba(180, 138, 90, 0.08)',
                padding: '1rem',
                fontSize: '0.85rem',
                textAlign: 'center',
                border: '1px solid rgba(180, 138, 90, 0.2)',
                animation: 'fadeIn 0.3s ease'
              }}>
                Thank you! Your testimonial has been posted successfully.
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              className="btn-luxury-submit"
              style={{ alignSelf: 'center', marginTop: '1rem' }}
            >
              Submit Review
            </button>
          </form>
        </motion.div>
      </div>

      <style>{`
        .review-card-light {
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .review-card-light:hover {
          border-color: var(--accent-color) !important;
          transform: translateY(-5px) !important;
          box-shadow: 0 15px 35px rgba(47, 41, 35, 0.06) !important;
        }
        .review-stars-wrap svg {
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .review-stars-wrap svg:nth-child(1) { transition-delay: 0ms; }
        .review-stars-wrap svg:nth-child(2) { transition-delay: 30ms; }
        .review-stars-wrap svg:nth-child(3) { transition-delay: 60ms; }
        .review-stars-wrap svg:nth-child(4) { transition-delay: 90ms; }
        .review-stars-wrap svg:nth-child(5) { transition-delay: 120ms; }
        .review-card-light:hover .review-stars-wrap svg {
          transform: scale(1.15) rotate(5deg);
        }
        
        /* Luxury Form Box Styles */
        .luxury-input {
          background-color: rgba(255, 255, 255, 0.5) !important;
          border: 1px solid rgba(185, 145, 95, 0.15) !important;
          border-radius: 16px !important;
          padding: 1rem 1.25rem !important;
          font-family: var(--font-sans) !important;
          font-size: 0.9rem !important;
          color: var(--text-primary) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
          box-shadow: inset 0 1px 4px rgba(58, 46, 37, 0.03) !important;
          outline: none !important;
        }
        .luxury-input:focus {
          background-color: #FFFFFF !important;
          border-color: #B9915F !important;
          box-shadow: 0 0 15px rgba(185, 145, 95, 0.15), inset 0 1px 4px rgba(58, 46, 37, 0.03) !important;
        }
        
        .star-btn {
          background: none !important;
          border: none !important;
          cursor: pointer !important;
          color: #B9915F !important;
          padding: 0.35rem !important;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .star-btn:hover {
          transform: scale(1.22) !important;
        }
        .star-btn svg {
          transition: fill 0.3s ease, stroke 0.3s ease, filter 0.3s ease !important;
        }
        .star-btn:hover svg {
          filter: drop-shadow(0 0 5px rgba(185, 145, 95, 0.45)) !important;
        }
        
        .btn-luxury-submit {
          position: relative !important;
          overflow: hidden !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          background: linear-gradient(135deg, #3A2E25 0%, #2F2923 100%) !important;
          color: #FCF8F2 !important;
          border: 1px solid #B9915F !important;
          border-radius: 16px !important;
          padding: 1.1rem 3rem !important;
          font-family: var(--font-sans) !important;
          font-weight: 500 !important;
          font-size: 0.8rem !important;
          letter-spacing: 0.2em !important;
          text-transform: uppercase !important;
          cursor: pointer !important;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
          box-shadow: 0 4px 15px rgba(58, 46, 37, 0.1) !important;
          outline: none !important;
        }
        .btn-luxury-submit:hover {
          background: linear-gradient(135deg, #4E3F33 0%, #3A2E25 100%) !important;
          box-shadow: 0 8px 30px rgba(185, 145, 95, 0.25) !important;
          transform: translateY(-2px) !important;
        }
        .btn-luxury-submit::after {
          content: '' !important;
          position: absolute !important;
          top: 0 !important;
          left: -150% !important;
          width: 100% !important;
          height: 100% !important;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.16) 50%,
            rgba(255, 255, 255, 0) 100%
          ) !important;
          transform: skewX(-25deg) !important;
        }
        .btn-luxury-submit:hover::after {
          animation: luxuryShine 1.5s cubic-bezier(0.16, 1, 0.3, 1) infinite !important;
        }
        .btn-luxury-submit:active {
          transform: translateY(0px) scale(0.98) !important;
        }

        @media (max-width: 992px) {
          .reviews-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 650px) {
          .reviews-grid {
            grid-template-columns: 1fr !important;
          }
          .review-form-box {
            padding: 2.5rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};
