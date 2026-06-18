import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import type { Perfume } from '../data/perfumes';
import { Heart, Eye, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  perfume: Perfume;
  onViewDetails: (perfume: Perfume) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ perfume, onViewDetails }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [isHovered, setIsHovered] = useState(false);
  const [adding, setAdding] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const favorited = isInWishlist(perfume.id);
  const defaultSize = perfume.sizes[0] || 30;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Relative coordinates of cursor inside the card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setMousePos({ x, y });
    
    // Normalized [-0.5, 0.5]
    const px = (x / rect.width) - 0.5;
    const py = (y / rect.height) - 0.5;
    
    // Subtle luxury tilt limit (6 degrees max)
    const maxTilt = 6;
    const rotateX = -py * maxTilt;
    const rotateY = px * maxTilt;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdding(true);
    addToCart(
      {
        id: perfume.id,
        name: perfume.name,
        price: perfume.price,
        size: defaultSize,
        image: perfume.image
      },
      1
    );
    setTimeout(() => setAdding(false), 800);
  };

  // Dynamic warm ivory & champagne moving light reflection
  const reflectionStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 3,
    opacity: isHovered ? 1 : 0,
    transition: 'opacity 0.5s ease',
    background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.18) 0%, rgba(244, 233, 215, 0.08) 35%, rgba(255, 255, 255, 0) 70%)`
  };

  return (
    <div 
      ref={cardRef}
      className="luxury-card"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        height: '100%',
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${isHovered ? -8 : 0}px) scale(${isHovered ? 1.015 : 1})`,
        transition: isHovered 
          ? 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.4s ease, box-shadow 0.4s ease'
          : 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.4s ease, box-shadow 0.4s ease',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Product Image Frame */}
      <div 
        className="hover-zoom"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          height: '360px',
          width: '100%',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          borderBottom: '1px solid var(--border-color)',
          transformStyle: 'preserve-3d'
        }}
        onClick={() => onViewDetails(perfume)}
      >
        <img 
          src={perfume.image} 
          alt={perfume.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />

        {/* Luxury Gold sweep overlay */}
        <div className="gold-sweep-overlay" />

        {/* Dynamic cursor-following light reflection */}
        <div style={reflectionStyle} />

        {/* Wishlist Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(perfume.id);
          }}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: '#FFFFFF',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: 'var(--shadow-subtle)',
            transition: 'var(--transition-medium)',
            color: favorited ? 'var(--accent-color)' : 'var(--text-primary)',
            zIndex: 10
          }}
          title={favorited ? "Remove from Wishlist" : "Add to Wishlist"}
          className="wishlist-btn"
        >
          <Heart size={18} fill={favorited ? 'var(--accent-color)' : 'none'} style={{ transition: 'transform 0.2s ease' }} />
        </button>

        {/* Premium center action icons overlay */}
        <div className="luxury-action-overlay">
          <button 
            onClick={(e) => { e.stopPropagation(); onViewDetails(perfume); }}
            className="luxury-action-btn"
            title="Quick View"
          >
            <Eye size={20} />
          </button>
          <button 
            onClick={handleAddToCart}
            className="luxury-action-btn"
            title={adding ? "Added" : "Add to Cart"}
            disabled={adding}
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>

      {/* Info Container */}
      <div style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        gap: '0.75rem'
      }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.25rem' }}>
            <span style={{
              fontSize: '0.75rem',
              color: 'var(--accent-color)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              fontWeight: 500
            }}>
              {perfume.category}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              ★ {perfume.rating.toFixed(1)}
            </span>
          </div>
          <h3 
            onClick={() => onViewDetails(perfume)}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.2rem',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            {perfume.name}
          </h3>
        </div>

        <p style={{
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          lineHeight: '1.5',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          height: '2.4rem'
        }}>
          {perfume.description}
        </p>

        {/* Pricing Actions (CTA buttons removed, keeping layout clean & editorial) */}
        <div style={{
          marginTop: 'auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1rem'
        }}>
          <span style={{
            fontSize: '0.8rem',
            color: 'var(--text-muted)'
          }}>
            From {defaultSize}ml
          </span>
          <span style={{
            fontSize: '1.1rem',
            fontWeight: 500,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-sans)'
          }}>
            ₹{perfume.price.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      <style>{`
        .wishlist-btn:hover {
          background-color: var(--accent-color) !important;
          color: #FFFFFF !important;
        }
        .wishlist-btn:hover svg {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
};
