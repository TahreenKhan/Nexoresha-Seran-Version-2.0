import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Perfume } from '../data/perfumes';
import { Heart, ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  perfume: Perfume;
  onViewDetails: (perfume: Perfume) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ perfume, onViewDetails }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [isHovered, setIsHovered] = useState(false);
  const [adding, setAdding] = useState(false);

  const favorited = isInWishlist(perfume.id);
  const defaultSize = perfume.sizes[0] || 30;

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

  return (
    <div 
      className="luxury-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        height: '100%'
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
          borderBottom: '1px solid var(--border-color)'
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
            background: '#FCFCFA',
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

        {/* Quick details overlay */}
        {isHovered && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(45, 45, 45, 0.03)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            animation: 'fadeIn 0.3s ease',
            zIndex: 5
          }}>
            <button 
              onClick={(e) => { e.stopPropagation(); onViewDetails(perfume); }}
              style={{
                backgroundColor: '#FCFCFA',
                border: 'none',
                color: 'var(--text-primary)',
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-medium)',
                transition: 'var(--transition-fast)'
              }}
              className="quick-action-btn"
              title="View Details"
            >
              <Eye size={18} />
            </button>
            <button 
              onClick={handleAddToCart}
              style={{
                backgroundColor: '#FCFCFA',
                border: 'none',
                color: 'var(--text-primary)',
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-medium)',
                transition: 'var(--transition-fast)'
              }}
              className="quick-action-btn"
              title="Add to Cart"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        )}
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

        {/* Pricing & Button Actions */}
        <div style={{
          marginTop: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <div style={{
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

          <div style={{
            display: 'flex',
            gap: '0.5rem'
          }}>
            <button 
              onClick={() => onViewDetails(perfume)}
              className="btn-secondary"
              style={{
                flex: 1,
                fontSize: '0.7rem',
                padding: '0.75rem 1rem',
                letterSpacing: '0.1em'
              }}
            >
              Details
            </button>
            <button 
              onClick={handleAddToCart}
              className="btn-primary"
              style={{
                flex: 1.5,
                fontSize: '0.7rem',
                padding: '0.75rem 1rem',
                letterSpacing: '0.1em',
                backgroundColor: adding ? 'var(--accent-color)' : 'var(--text-primary)',
                borderColor: adding ? 'var(--accent-color)' : 'var(--text-primary)'
              }}
              disabled={adding}
            >
              {adding ? 'Added' : 'Add to Cart'}
            </button>
          </div>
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
        .quick-action-btn:hover {
          background-color: var(--accent-color) !important;
          color: #FFFFFF !important;
          transform: translateY(-3px);
        }
      `}</style>
    </div>
  );
};
