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
        backgroundColor: '#252525', // Premium Dark Background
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
            {homepageContent.reviewsHeader.tagline}
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            color: '#FCFCFA', // Light heading
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {homepageContent.reviewsHeader.title}
          </h2>
          <p style={{
            fontSize: '0.95rem',
            color: 'rgba(252, 252, 250, 0.75)', // Light muted text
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
                backgroundColor: '#323232', // Review Card Background
                border: rev.isPinned ? '1px solid #A67C52' : '1px solid rgba(255, 255, 255, 0.05)',
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
                position: 'relative',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.2)' // Elegant depth and shadows
              }}
              className="review-card-dark"
            >
              {rev.isPinned && (
                <div style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  color: '#A67C52',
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
              <div style={{ display: 'flex', gap: '0.25rem', color: '#A67C52' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < rev.rating ? '#A67C52' : 'none'} 
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p style={{
                fontSize: '0.9rem',
                color: 'rgba(252, 252, 250, 0.8)', // Review body
                lineHeight: '1.8',
                fontStyle: 'italic'
              }}>
                "{rev.text}"
              </p>

              {/* Client metadata */}
              <div style={{
                marginTop: 'auto',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#FCFCFA' // Client Name
                }}>
                  {rev.name}
                </span>
                <span style={{
                  fontSize: '0.75rem',
                  color: 'rgba(252, 252, 250, 0.5)'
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
            backgroundColor: '#323232', // Matches card theme background
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '3.5rem 3rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
          }}
          className="review-form-box"
        >
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.6rem',
              color: '#FCFCFA',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Share Your Experience
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: 'rgba(252, 252, 250, 0.75)',
              marginTop: '0.5rem'
            }}>
              Your feedback helps us continue crafting premium, unforgettable products.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Input Name */}
            <div>
              <label htmlFor="rev-name" style={{ color: 'rgba(252, 252, 250, 0.65)' }}>Full Name</label>
              <input 
                id="rev-name"
                type="text" 
                placeholder="e.g. Isabella Mercer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ 
                  width: '100%', 
                  backgroundColor: '#252525', 
                  color: '#FCFCFA',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
                required
              />
            </div>

            {/* Rating Star Selection */}
            <div>
              <label style={{ color: 'rgba(252, 252, 250, 0.65)' }}>Select Rating</label>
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
                        color: '#A67C52',
                        padding: '0.25rem'
                      }}
                    >
                      <Star 
                        size={24}
                        fill={(hoverRating !== null ? starVal <= hoverRating : starVal <= rating) ? '#A67C52' : 'none'}
                        strokeWidth={1.5}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Review Text */}
            <div>
              <label htmlFor="rev-text" style={{ color: 'rgba(252, 252, 250, 0.65)' }}>Your Review</label>
              <textarea 
                id="rev-text"
                rows={4}
                placeholder="Write your fragrance thoughts here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                style={{ 
                  width: '100%', 
                  backgroundColor: '#252525', 
                  color: '#FCFCFA',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  resize: 'vertical' 
                }}
                required
              />
            </div>

            {/* Submission alert */}
            {submitted && (
              <div style={{
                color: '#A67C52',
                backgroundColor: 'rgba(166, 124, 82, 0.1)',
                padding: '1rem',
                fontSize: '0.85rem',
                textAlign: 'center',
                border: '1px solid rgba(166, 124, 82, 0.25)',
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
        .review-card-dark {
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
        }
        .review-card-dark:hover {
          border-color: #A67C52 !important;
          transform: translateY(-5px) !important;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.35) !important;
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
