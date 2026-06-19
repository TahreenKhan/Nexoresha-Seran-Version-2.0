import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import type { Perfume } from '../data/perfumes';
import { X, Heart, Plus, Minus, ShieldCheck, Sparkles, Droplet, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductDetailsModalProps {
  perfume: Perfume;
  onClose: () => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ perfume, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedSize, setSelectedSize] = useState<number>(perfume.sizes[0] || 30);
  const [quantity, setQuantity] = useState<number>(1);
  const [adding, setAdding] = useState(false);
  const [imgParallax, setImgParallax] = useState({ x: 0, y: 0 });
  const leftPanelRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const favorited = isInWishlist(perfume.id);

  // Dynamic luxury sizing pricing formula
  const getCalculatedPrice = () => {
    if (selectedSize === 30) return perfume.price;
    if (selectedSize === 50) return Math.round(perfume.price * 1.35 / 100) * 100;
    if (selectedSize === 100) return Math.round(perfume.price * 1.85 / 100) * 100;
    return perfume.price;
  };

  const calculatedPrice = getCalculatedPrice();

  const handleAddToCart = () => {
    setAdding(true);
    addToCart(
      {
        id: perfume.id,
        name: perfume.name,
        price: calculatedPrice,
        size: selectedSize,
        image: perfume.image
      },
      quantity
    );
    setTimeout(() => {
      setAdding(false);
      onClose();
    }, 600);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!leftPanelRef.current) return;
    const rect = leftPanelRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // [-0.5, 0.5]
    const y = (e.clientY - rect.top) / rect.height - 0.5; // [-0.5, 0.5]
    setImgParallax({ x: x * 15, y: y * 15 }); // Subtle 15px parallax shift
  };

  const handleMouseLeave = () => {
    setImgParallax({ x: 0, y: 0 });
  };

  // Determine luxury characteristics based on category
  const isPremium = perfume.category === 'Oud' || perfume.category === 'Luxury';
  const strengthText = isPremium ? 'Extrait de Parfum' : 'Eau de Parfum';
  const concentrationVal = isPremium ? '25% Concentration' : '18% Concentration';
  const longevityText = isPremium ? '8 - 12 Hours (Intense)' : '6 - 8 Hours (Long Lasting)';
  const longevityPct = isPremium ? 85 : 60;
  const sillageText = isPremium ? 'Commanding & Heavy Trail' : 'Moderate & Elegant Radiance';
  const sillagePct = isPremium ? 80 : 55;

  // Custom luxury ingredient highlight mapper
  const getIngredientHighlight = (id: string) => {
    const highlights: Record<string, string> = {
      '1': 'Cambodian Oud Wood, Saffron, Fine Leather Accord, Ambergris',
      '2': 'Mysore Sandalwood, Sicilian Bergamot, Cardamom Pods, Vetiver',
      '3': 'French Tuberose, Jasmine Grandiflorum, White Musk, Patchouli',
      '4': 'Sichuan Pepper, Vetiver Bourbon, Virginia Cedarwood, Benzoin Resin',
      '5': 'Damask Rose Absolute, Madagascar Vanilla Pods, Siam Benzoin, Honey',
      '6': 'Mediterranean Orange Blossom, Amalfi Lemon, Sea Salt, Driftwood',
      '7': 'Mysore Sandalwood, Papyrus Essence, Turkish Cinnamon, Leather',
      '8': 'Damask Rose Petals, Chinese Lychee, White Musk, Red Rhubarb'
    };
    return highlights[id] || 'Natural Essential Oils, Organic Botanical Extracts';
  };

  const ingredientText = getIngredientHighlight(perfume.id);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={14} fill="#B9915F" stroke="#B9915F" />);
      } else {
        stars.push(<Star key={i} size={14} stroke="rgba(185, 145, 95, 0.3)" fill="none" />);
      }
    }
    return <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>{stars}</div>;
  };

  // Stagger variants for right side text elements
  const rightColumnVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any } 
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      {/* Warm light translucent blur backdrop */}
      <motion.div 
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(242, 236, 226, 0.65)',
          backdropFilter: 'blur(25px)',
          WebkitBackdropFilter: 'blur(25px)'
        }}
      />

      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as any }}
        className="modal-content-card"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1100px',
          maxHeight: '92vh',
          backgroundColor: '#F7F2EA', // Primary Background
          border: '1px solid #E3D5C4', // Soft warm beige border
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          zIndex: 111,
          boxShadow: '0 30px 70px rgba(58, 46, 37, 0.12)', // Soft boutique shadow
          borderRadius: '24px',
          overflow: 'hidden'
        }}
      >
        {/* Elegant circular glass close button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'rgba(252, 248, 242, 0.8)',
            border: '1px solid #E3D5C4',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#B9915F',
            zIndex: 120,
            transition: 'all 0.3s ease'
          }}
          className="luxury-close-btn"
        >
          <X size={20} />
        </button>

        {/* LEFT COLUMN: Cinematic Image Presentation (Light Boutique Spotlights) */}
        <div 
          ref={leftPanelRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="modal-image-panel"
          style={{
            background: 'linear-gradient(135deg, #F7F2EA 0%, #FCF8F2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            height: '100%',
            minHeight: '600px',
            boxShadow: 'inset 0 0 50px rgba(185, 145, 95, 0.08)' // Soft champagne glow
          }}
        >
          {/* Spotlight behind the bottle */}
          <div style={{
            position: 'absolute',
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(185, 145, 95, 0.15) 0%, rgba(185, 145, 95, 0) 70%)',
            zIndex: 1,
            filter: 'blur(25px)',
            pointerEvents: 'none'
          }} />

          {/* Mirror reflection beneath bottle (Soft blend opacity) */}
          <div style={{
            position: 'absolute',
            bottom: '-120px',
            width: '100%',
            height: '240px',
            backgroundImage: `url(${perfume.image})`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center bottom',
            transform: 'scaleY(-0.6) translateY(80px)',
            opacity: 0.08,
            filter: 'blur(4px)',
            maskImage: 'linear-gradient(to top, transparent 35%, rgba(0, 0, 0, 0.8) 100%)',
            WebkitMaskImage: 'linear-gradient(to top, transparent 35%, rgba(0, 0, 0, 0.8) 100%)',
            pointerEvents: 'none',
            zIndex: 1
          }} />

          {/* Floating bottle container with parallax */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
            style={{
              x: imgParallax.x,
              y: imgParallax.y,
              width: '75%',
              height: '75%',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
          >
            <motion.img 
              src={perfume.image} 
              alt={perfume.name} 
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 15px 30px rgba(58, 46, 37, 0.15))'
              }}
            />
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Editorial Profile */}
        <motion.div 
          variants={rightColumnVariants}
          initial="hidden"
          animate="show"
          className="modal-info-panel"
          style={{
            padding: '3.5rem 3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
            overflowY: 'auto',
            maxHeight: '92vh',
            color: '#3A2E25', // Primary Text
            backgroundColor: 'rgba(252, 248, 242, 0.8)' // Warm cream glass surface
          }}
        >
          {/* Header */}
          <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontSize: '0.75rem',
                color: '#B9915F', // Accent gold color
                textTransform: 'uppercase',
                letterSpacing: '0.25em',
                fontWeight: 600
              }}>
                {perfume.category} Collection
              </span>
              {renderStars(perfume.rating)}
            </div>
            
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.5rem',
              color: '#3A2E25', // Primary Text
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              lineHeight: '1.2'
            }}>
              {perfume.name}
            </h2>
            
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <span style={{ 
                fontSize: '0.7rem', 
                backgroundColor: 'rgba(185, 145, 95, 0.12)', 
                border: '1px solid rgba(185, 145, 95, 0.25)', 
                color: '#B9915F',
                padding: '0.25rem 0.6rem',
                borderRadius: '4px',
                fontWeight: 500
              }}>
                {strengthText}
              </span>
              <span style={{ fontSize: '0.75rem', color: '#7A6A5A' }}>
                {concentrationVal}
              </span>
            </div>
          </motion.div>

          {/* Description & Story */}
          <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p style={{
              fontSize: '0.9rem',
              color: '#7A6A5A', // Secondary Text
              lineHeight: '1.7',
              margin: 0
            }}>
              {perfume.longDescription}
            </p>
            <span style={{
              fontStyle: 'italic',
              fontSize: '0.8rem',
              color: 'rgba(185, 145, 95, 0.8)',
              marginTop: '0.25rem'
            }}>
              Fragrance Journey: {perfume.description}
            </span>
          </motion.div>

          {/* Fragrance Notes Profile - Cream Glass Cards */}
          <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#3A2E25', // Primary Text
              borderBottom: '1px solid rgba(185, 145, 95, 0.2)', // Divider line
              paddingBottom: '0.5rem'
            }}>
              Olfactive Profile
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0.75rem'
            }} className="notes-grid">
              {/* Top Notes */}
              <div className="glass-note-card">
                <span style={{ fontSize: '0.65rem', color: '#B9915F', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', letterSpacing: '0.05em' }}>
                  <Sparkles size={11} color="#B9915F" /> TOP
                </span>
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#3A2E25', lineHeight: '1.4' }}>{perfume.topNotes}</span>
              </div>
              {/* Heart Notes */}
              <div className="glass-note-card">
                <span style={{ fontSize: '0.65rem', color: '#B9915F', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', letterSpacing: '0.05em' }}>
                  <Droplet size={11} color="#B9915F" /> HEART
                </span>
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#3A2E25', lineHeight: '1.4' }}>{perfume.heartNotes}</span>
              </div>
              {/* Base Notes */}
              <div className="glass-note-card">
                <span style={{ fontSize: '0.65rem', color: '#B9915F', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', letterSpacing: '0.05em' }}>
                  <ShieldCheck size={11} color="#B9915F" /> BASE
                </span>
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#3A2E25', lineHeight: '1.4' }}>{perfume.baseNotes}</span>
              </div>
            </div>
          </motion.div>

          {/* Luxury Characteristics Gauges */}
          <motion.div variants={itemVariants} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: 'rgba(255, 255, 255, 0.60)', // Card Background
            border: '1px solid #E3D5C4', // Soft beige border
            borderRadius: '12px',
            padding: '1.25rem'
          }}>
            {/* Longevity Gauge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span style={{ fontWeight: 600, color: '#3A2E25', letterSpacing: '0.05em' }}>LONGEVITY</span>
                <span style={{ color: '#B9915F' }}>{longevityText}</span>
              </div>
              <div style={{ height: '4px', width: '100%', backgroundColor: 'rgba(185, 145, 95, 0.15)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${longevityPct}%`, backgroundColor: '#B9915F', borderRadius: '2px' }} />
              </div>
            </div>

            {/* Sillage Gauge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span style={{ fontWeight: 600, color: '#3A2E25', letterSpacing: '0.05em' }}>SILLAGE</span>
                <span style={{ color: '#B9915F' }}>{sillageText}</span>
              </div>
              <div style={{ height: '4px', width: '100%', backgroundColor: 'rgba(185, 145, 95, 0.15)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${sillagePct}%`, backgroundColor: '#B9915F', borderRadius: '2px' }} />
              </div>
            </div>

            {/* Ingredient Highlights */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', borderTop: '1px solid rgba(185, 145, 95, 0.2)', paddingTop: '0.75rem', marginTop: '0.25rem' }}>
              <span style={{ fontSize: '0.65rem', color: '#7A6A5A', fontWeight: 600, letterSpacing: '0.05em' }}>LUXURY INGREDIENT HIGHLIGHTS</span>
              <span style={{ fontSize: '0.75rem', color: '#3A2E25' }}>{ingredientText}</span>
            </div>
          </motion.div>

          {/* Size Selector */}
          <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#3A2E25' }}>
                Select Size
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#3A2E25', letterSpacing: '0.02em' }}>
                ₹{calculatedPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {perfume.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    border: '1px solid',
                    borderColor: selectedSize === size ? '#B9915F' : '#E3D5C4',
                    backgroundColor: selectedSize === size ? 'rgba(185, 145, 95, 0.08)' : 'rgba(255, 255, 255, 0.65)',
                    color: selectedSize === size ? '#3A2E25' : '#7A6A5A',
                    padding: '0.75rem 1.25rem',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    flex: 1
                  }}
                  className="luxury-size-btn"
                >
                  {size}ml
                </button>
              ))}
            </div>
          </motion.div>

          {/* Counter and CTA Buttons */}
          <motion.div variants={itemVariants} style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'stretch',
            marginTop: '0.5rem'
          }}>
            {/* Sleek Qty Adjustment */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #E3D5C4',
              borderRadius: '8px',
              padding: '0.5rem 0.75rem',
              backgroundColor: 'rgba(255, 255, 255, 0.65)'
            }}>
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', color: '#7A6A5A' }}
                className="qty-btn"
              >
                <Minus size={14} />
              </button>
              <span style={{
                fontSize: '0.85rem',
                minWidth: '32px',
                textAlign: 'center',
                fontWeight: 500,
                color: '#3A2E25'
              }}>
                {quantity}
              </span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem', color: '#7A6A5A' }}
                className="qty-btn"
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Action CTA buttons */}
            <button 
              onClick={handleAddToCart}
              className="btn-luxury-cart"
              style={{
                flex: 2,
                borderRadius: '8px',
                fontSize: '0.8rem',
                padding: '0.875rem 2rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              disabled={adding}
            >
              {adding ? 'ADDING...' : 'ADD TO CART'}
            </button>

            <button 
              onClick={() => toggleWishlist(perfume.id)}
              style={{
                border: '1px solid #E3D5C4',
                backgroundColor: favorited ? 'rgba(185, 145, 95, 0.12)' : 'rgba(255, 255, 255, 0.65)',
                color: favorited ? '#B9915F' : '#3A2E25',
                width: '52px',
                height: '52px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              className="luxury-wishlist-btn"
              title="Toggle Wishlist"
            >
              <Heart size={18} fill={favorited ? '#B9915F' : 'none'} color={favorited ? '#B9915F' : '#3A2E25'} />
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      <style>{`
        .luxury-close-btn:hover {
          background-color: rgba(185, 145, 95, 0.15) !important;
          color: #B9915F !important;
          border-color: #B9915F !important;
          transform: rotate(90deg);
        }
        .luxury-size-btn:hover {
          border-color: #B9915F !important;
          color: #3A2E25 !important;
          background-color: rgba(185, 145, 95, 0.04) !important;
        }
        .luxury-wishlist-btn:hover {
          border-color: #B9915F !important;
          color: #B9915F !important;
          background-color: rgba(185, 145, 95, 0.05) !important;
        }
        .qty-btn:hover {
          color: #3A2E25 !important;
        }
        .modal-info-panel::-webkit-scrollbar {
          width: 5px;
        }
        .modal-info-panel::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.03);
        }
        .modal-info-panel::-webkit-scrollbar-thumb {
          background: rgba(185, 145, 95, 0.25);
          border-radius: 3px;
        }
        .modal-info-panel::-webkit-scrollbar-thumb:hover {
          background: #B9915F;
        }
        @media (max-width: 900px) {
          .modal-content-card {
            grid-template-columns: 1fr !important;
            max-height: 95vh !important;
            overflow-y: auto !important;
          }
          .modal-image-panel {
            min-height: 350px !important;
            height: 350px !important;
          }
          .modal-info-panel {
            padding: 2rem !important;
            max-height: none !important;
            overflow-y: visible !important;
          }
        }
        @media (max-width: 500px) {
          .notes-grid {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
        }
      `}</style>
    </div>
  );
};
