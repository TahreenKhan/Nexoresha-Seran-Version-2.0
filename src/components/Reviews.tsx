import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Pin } from 'lucide-react';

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
            {homepageContent.reviewsHeader.tagline}
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {homepageContent.reviewsHeader.title}
          </h2>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            {homepageContent.reviewsHeader.description}
          </p>
        </div>

        {/* Review Cards Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
            marginBottom: '6rem'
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

        {/* Add Review Form Box */}
        <div 
          style={{
            maxWidth: '650px',
            margin: '0 auto',
            backgroundColor: 'var(--card-bg)',
            border: '1px solid var(--border-color)',
            padding: '3.5rem 3rem',
            boxShadow: 'var(--shadow-medium)'
          }}
          className="review-form-box"
        >
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.6rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Share Your Experience
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginTop: '0.5rem'
            }}>
              Your feedback helps us continue crafting premium, unforgettable products.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Input Name */}
            <div>
              <label htmlFor="rev-name" style={{ color: 'var(--text-muted)' }}>Full Name</label>
              <input 
                id="rev-name"
                type="text" 
                placeholder="e.g. Isabella Mercer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ 
                  width: '100%', 
                  backgroundColor: '#FFFFFF', 
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)'
                }}
                required
              />
            </div>

            {/* Rating Star Selection */}
            <div>
              <label style={{ color: 'var(--text-muted)' }}>Select Rating</label>
              <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0' }}>
                {Array.from({ length: 5 }).map((_, i) => {
                  const starVal = i + 1;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(starVal)}
                      onMouseEnter={() => setHoverRating(starVal)}
                      onMouseLeave={() => setHoverRating(null)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--accent-color)',
                        padding: '0.25rem'
                      }}
                    >
                      <Star 
                        size={24}
                        fill={(hoverRating !== null ? starVal <= hoverRating : starVal <= rating) ? 'var(--accent-color)' : 'none'}
                        strokeWidth={1.5}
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
                style={{ 
                  width: '100%', 
                  backgroundColor: '#FFFFFF', 
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  resize: 'vertical' 
                }}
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
              className="btn-primary"
              style={{ alignSelf: 'center', padding: '1rem 3rem', marginTop: '1rem' }}
            >
              Submit Review
            </button>
          </form>
        </div>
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
