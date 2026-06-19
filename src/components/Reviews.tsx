import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const getFragranceInfo = (reviewItem: any) => {
  if (!reviewItem) return 'Seran Mystique';
  if (reviewItem.fragrance) return reviewItem.fragrance;
  const t = (reviewItem.text || reviewItem.review || '').toLowerCase();
  if (t.includes('mystique')) return 'Seran Mystique';
  if (t.includes('imperiale') || t.includes('oud')) return 'Oud Imperiale';
  if (t.includes('nuit') || t.includes('blanche')) return 'Nuit Blanche';
  if (t.includes('aura') || t.includes('gold') || t.includes(' vanilla')) return "Aura d'Or";
  return 'Seran Mystique'; // default luxury fragrance
};

const getReviewLocation = (reviewItem: any) => {
  if (!reviewItem) return 'Milan, Italy';
  if (reviewItem.location) return reviewItem.location;
  const n = (reviewItem.name || '').toLowerCase();
  if (n.includes('aria') || n.includes('montgomery')) return 'London, UK';
  if (n.includes('marcus') || n.includes('sterling')) return 'Beverly Hills, USA';
  if (n.includes('elena') || n.includes('rostova')) return 'Paris, France';
  return 'Milan, Italy'; // default luxury destination
};

export const Reviews: React.FC = () => {
  const { reviews, addReview, homepageContent } = useApp();
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Fallback Mock Luxury Reviews
  const fallbackReviews = [
    {
      id: 'fb1',
      name: "Ahmed Khan",
      text: "Elegant, deep and unforgettable.",
      review: "Elegant, deep and unforgettable.",
      location: "Mumbai, India",
      fragrance: "Seran Mystique",
      rating: 5,
      date: "2026-06-18",
      status: "approved"
    },
    {
      id: 'fb2',
      name: "Aria Montgomery",
      text: "Seran Mystique has become my absolute signature. It lasts over 12 hours on my skin and I get compliments constantly.",
      review: "Seran Mystique has become my absolute signature. It lasts over 12 hours on my skin and I get compliments constantly.",
      location: "London, UK",
      fragrance: "Seran Mystique",
      rating: 5,
      date: "2026-05-12",
      status: "approved"
    },
    {
      id: 'fb3',
      name: "Marcus Sterling",
      text: "The Cambodian oud in Oud Imperiale is warm, rich, and sophisticated. Highly recommend for evening events.",
      review: "The Cambodian oud in Oud Imperiale is warm, rich, and sophisticated. Highly recommend for evening events.",
      location: "Beverly Hills, USA",
      fragrance: "Oud Imperiale",
      rating: 5,
      date: "2026-06-02",
      status: "approved"
    }
  ];

  // Carousel States - Filter out any empty/malformed reviews to prevent blank cards
  const approvedReviews = reviews.filter(
    (r) =>
      r.status === 'approved' &&
      (r.name || '').trim() !== '' &&
      (r.text || r.review || '').trim() !== ''
  );
  const displayReviews = approvedReviews.length > 0 ? approvedReviews : fallbackReviews;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  // Clamped Safe Index in case of list updates/deletes
  const activeIndex = currentIndex >= displayReviews.length ? 0 : currentIndex;

  // Auto-slide effect (every 4.5 seconds)
  useEffect(() => {
    if (displayReviews.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % displayReviews.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [displayReviews.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + displayReviews.length) % displayReviews.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % displayReviews.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      alert('Please fill out all fields.');
      return;
    }
    
    addReview({ name, rating, text });
    setCurrentIndex(0);
    setDirection(0);
    setName('');
    setRating(5);
    setText('');
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  // Motion animation variants for slide + fade
  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 80 : -80,
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <section 
      id="reviews" 
      style={{
        padding: '4.5rem 0 5rem 0',
        backgroundColor: '#E9DFD0',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '2.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{
            fontSize: '0.85rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--accent-color)',
            fontWeight: 600,
            display: 'block',
            marginBottom: '0.5rem'
          }}>
            {homepageContent.reviewsHeader.tagline}
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'calc(1.8rem + 1vw)',
            textTransform: 'uppercase',
            color: '#2F2923',
            margin: 0
          }}>
            {homepageContent.reviewsHeader.title}
          </h2>
          <p style={{
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            maxWidth: '550px',
            lineHeight: '1.6',
            marginTop: '0.3rem',
            marginRight: 'auto',
            marginLeft: 'auto'
          }}>
            {homepageContent.reviewsHeader.description}
          </p>
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="reviews-layout-grid">
          {/* Left Column (60% width): Testimonial Carousel */}
          <div className="reviews-carousel-col">
            <div style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              perspective: '1200px'
            }}>
              <div className="luxury-featured-review-card">
                <div className="luxury-card-gold-sweep" />

                {displayReviews.length === 0 ? (
                  <div style={{
                    textAlign: 'center',
                    padding: '2.5rem 1rem',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    color: '#6E6256',
                    fontSize: '1.1rem'
                  }}>
                    No collector reviews available yet.
                  </div>
                ) : (
                  <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                      key={displayReviews[activeIndex]?.id || activeIndex}
                      custom={direction}
                      variants={variants}
                      initial={direction === 0 ? "center" : "enter"}
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { type: 'spring', stiffness: 220, damping: 26 },
                        opacity: { duration: 0.28 },
                        scale: { duration: 0.25 }
                      }}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        width: '100%',
                        height: '100%',
                        gap: '1.5rem'
                      }}
                    >
                      {/* Star Rating & Verified Badge */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '0.35rem', color: '#B48A5A' }}>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              size={18} 
                              fill={i < (displayReviews[activeIndex]?.rating ?? 5) ? '#B48A5A' : 'none'} 
                              strokeWidth={1.5}
                              style={{ filter: 'drop-shadow(0 0 2px rgba(180, 138, 90, 0.2))' }}
                            />
                          ))}
                        </div>
                        <div className="luxury-verified-badge">
                          <span className="luxury-verified-dot" />
                          <span>Verified Collector</span>
                        </div>
                      </div>

                      {/* Review Text */}
                      <blockquote style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'calc(1.05rem + 0.25vw)',
                        lineHeight: '1.65',
                        color: '#2F2923',
                        fontStyle: 'italic',
                        fontWeight: 300,
                        margin: 0,
                        textIndent: '-0.3em',
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        “{displayReviews[activeIndex]?.text || displayReviews[activeIndex]?.review || ""}”
                      </blockquote>

                      {/* Client Metadata */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        borderTop: '1px solid rgba(180, 138, 90, 0.15)',
                        paddingTop: '1.25rem'
                      }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            color: '#2F2923',
                            letterSpacing: '0.05em'
                          }}>
                            {displayReviews[activeIndex]?.name || ""}
                          </span>
                          <span style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            color: '#6E6256',
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase'
                          }}>
                            {getReviewLocation(displayReviews[activeIndex])}
                          </span>
                        </div>

                        <span className="luxury-purchase-badge">
                          Purchased: {getFragranceInfo(displayReviews[activeIndex])}
                        </span>
                      </div>

                      {/* Redesigned Footer Row using Flex layout */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '24px', // Spacing between log text and arrows
                        borderTop: '1px solid rgba(180, 138, 90, 0.15)',
                        paddingTop: '1.25rem',
                        marginTop: '0.25rem'
                      }}>
                        {/* Left side: Collector Log date */}
                        <span style={{ fontSize: '0.72rem', color: 'rgba(110, 98, 86, 0.65)' }}>
                          Collector Log: {displayReviews[activeIndex]?.date || ""}
                        </span>

                        {/* Right side: Previous / Next arrow buttons */}
                        {displayReviews.length > 1 && (
                          <div className="luxury-carousel-controls">
                            <button 
                              onClick={handlePrev}
                              className="luxury-carousel-btn"
                              title="Previous testimonial"
                            >
                              ←
                            </button>
                            <button 
                              onClick={handleNext}
                              className="luxury-carousel-btn"
                              title="Next testimonial"
                            >
                              →
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (40% width): Review Submission Form */}
          <div className="reviews-form-col">
            <motion.div 
              whileHover={{ 
                y: -6, 
                boxShadow: "0 40px 80px rgba(58, 46, 37, 0.12)", 
                borderColor: "rgba(185, 145, 95, 0.3)" 
              }}
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(252, 248, 242, 0.75)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: '1px solid rgba(185, 145, 95, 0.2)',
                borderRadius: '28px',
                padding: '2.5rem',
                boxShadow: '0 30px 60px rgba(58, 46, 37, 0.08)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease'
              }}
              className="review-form-box"
            >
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

              <div style={{ textAlign: 'center', marginBottom: '1.5rem', position: 'relative', zIndex: 2 }}>
                <h3 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.5rem',
                  color: 'var(--text-primary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  margin: 0
                }}>
                  Share Your Experience
                </h3>
                <p style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.5rem',
                  lineHeight: 1.4,
                  margin: 0
                }}>
                  Your feedback helps us continue crafting premium, unforgettable products.
                </p>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', position: 'relative', zIndex: 2, flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <label htmlFor="rev-name" style={{ color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Full Name</label>
                  <input 
                    id="rev-name"
                    type="text" 
                    placeholder="e.g. Isabella Mercer"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="luxury-input"
                    style={{ width: '100%', padding: '0.8rem 1rem' }}
                    required
                  />
                </div>

                <div>
                  <label style={{ color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Select Rating</label>
                  <div style={{ display: 'flex', gap: '0.25rem', margin: '0.25rem 0' }}>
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
                          style={{ padding: '0.2rem' }}
                        >
                          <Star 
                            size={20}
                            fill={isActive ? '#B9915F' : 'none'}
                            stroke={isActive ? '#B9915F' : '#B9915F'}
                            strokeWidth={1.5}
                            style={{
                              transition: 'transform 0.2s ease',
                              filter: isActive ? 'drop-shadow(0 0 4px rgba(185, 145, 95, 0.25))' : 'none'
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="rev-text" style={{ color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Your Review</label>
                  <textarea 
                    id="rev-text"
                    rows={3}
                    placeholder="Write your fragrance thoughts here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="luxury-input"
                    style={{ width: '100%', resize: 'none', padding: '0.8rem 1rem' }}
                    required
                  />
                </div>

                {submitted && (
                  <div style={{
                    color: 'var(--accent-color)',
                    backgroundColor: 'rgba(180, 138, 90, 0.08)',
                    padding: '0.75rem',
                    fontSize: '0.8rem',
                    textAlign: 'center',
                    border: '1px solid rgba(180, 138, 90, 0.2)',
                    animation: 'fadeIn 0.3s ease'
                  }}>
                    Thank you! Your testimonial has been posted successfully.
                  </div>
                )}

                <button 
                  type="submit" 
                  className="btn-luxury-submit"
                  style={{ alignSelf: 'center', marginTop: '0.5rem', padding: '0.9rem 2.5rem' }}
                >
                  Submit Review
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .reviews-layout-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 40px;
          align-items: stretch;
          max-width: 1300px;
          margin: 0 auto;
        }

        .reviews-carousel-col {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .reviews-form-col {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .luxury-featured-review-card {
          width: 100%;
          height: 100%;
          border-radius: 28px;
          padding: 2.5rem;
          background: rgba(253, 250, 244, 0.72) !important;
          backdrop-filter: blur(24px) !important;
          -webkit-backdrop-filter: blur(24px) !important;
          border: 1px solid rgba(180, 138, 90, 0.28) !important;
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.55), 
            0 30px 70px rgba(47, 41, 35, 0.08), 
            0 10px 30px rgba(47, 41, 35, 0.04) !important;
          position: relative;
          overflow: hidden;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          transform-style: preserve-3d;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .luxury-featured-review-card:hover {
          transform: translateY(-8px) rotateX(2deg) rotateY(1deg) !important;
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.55), 
            0 45px 95px rgba(47, 41, 35, 0.12), 
            0 15px 40px rgba(47, 41, 35, 0.06) !important;
          border-color: rgba(180, 138, 90, 0.45) !important;
        }

        .luxury-card-gold-sweep {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(180, 138, 90, 0.02) 45%,
            rgba(180, 138, 90, 0.06) 50%,
            rgba(180, 138, 90, 0.02) 55%,
            rgba(255, 255, 255, 0) 70%
          );
          background-size: 200% 200%;
          background-position: 150% 150%;
          transition: background-position 0.9s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
          z-index: 1;
        }

        .luxury-featured-review-card:hover .luxury-card-gold-sweep {
          background-position: -50% -50%;
        }

        .luxury-verified-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-sans);
          font-size: 0.65rem;
          font-weight: 600;
          color: #B48A5A;
          background: rgba(180, 138, 90, 0.08);
          border: 1px solid rgba(180, 138, 90, 0.15);
          border-radius: 6px;
          padding: 3px 8px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .luxury-verified-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: #B48A5A;
          display: inline-block;
        }

        .luxury-purchase-badge {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          font-weight: 500;
          color: #FCF8F2;
          background-color: #3A2E25;
          border: 1px solid #B48A5A;
          border-radius: 20px;
          padding: 4px 12px;
          letter-spacing: 0.05em;
        }

        .luxury-carousel-controls {
          display: flex;
          gap: 10px;
          z-index: 5;
        }

        .luxury-carousel-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(180, 138, 90, 0.45) !important;
          background: rgba(255, 255, 255, 0.3) !important;
          color: #B48A5A !important;
          cursor: pointer !important;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          font-family: system-ui, sans-serif;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        .luxury-carousel-btn:hover {
          background: #B48A5A !important;
          color: #FFFDF9 !important;
          transform: scale(1.08) !important;
          box-shadow: 0 4px 12px rgba(180, 138, 90, 0.22);
        }
        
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
          .reviews-layout-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .luxury-featured-review-card {
            padding: 2rem 1.5rem;
            border-radius: 20px;
          }
          .review-form-box {
            padding: 2rem 1.5rem !important;
          }
          .luxury-purchase-badge {
            font-size: 0.65rem;
            padding: 3px 10px;
          }
        }
      `}</style>
    </section>
  );
};

