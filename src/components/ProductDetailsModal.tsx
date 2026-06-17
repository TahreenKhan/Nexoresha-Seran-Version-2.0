import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Perfume } from '../data/perfumes';
import { X, Heart, Plus, Minus, ShieldCheck, Sparkles, Droplet } from 'lucide-react';

interface ProductDetailsModalProps {
  perfume: Perfume;
  onClose: () => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ perfume, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedSize, setSelectedSize] = useState<number>(perfume.sizes[0] || 30);
  const [quantity, setQuantity] = useState<number>(1);
  const [adding, setAdding] = useState(false);

  const favorited = isInWishlist(perfume.id);

  // Dynamic luxury sizing pricing formula
  const getCalculatedPrice = () => {
    if (selectedSize === 30) return perfume.price;
    if (selectedSize === 50) return Math.round(perfume.price * 1.35 / 100) * 100; // Round to nearest 100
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
      animation: 'fadeIn 0.3s ease'
    }}>
      {/* Dark backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(45, 45, 45, 0.5)',
          backdropFilter: 'blur(4px)'
        }}
      />

      {/* Modal Container */}
      <div 
        className="modal-content"
        style={{
          position: 'relative',
          width: '90%',
          maxWidth: '1000px',
          maxHeight: '90vh',
          backgroundColor: '#FCFCFA',
          border: '1px solid var(--border-color)',
          display: 'flex',
          zIndex: 111,
          boxShadow: 'var(--shadow-medium)',
          overflowY: 'auto',
          animation: 'fadeInUp 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards'
        }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            zIndex: 120
          }}
        >
          <X size={24} />
        </button>

        {/* Layout columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1.2fr',
          width: '100%'
        }} className="modal-grid">
          {/* Left Column: Image */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            position: 'relative'
          }}>
            <img 
              src={perfume.image} 
              alt={perfume.name} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

          {/* Right Column: Info */}
          <div style={{
            padding: '3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }} className="modal-info-panel">
            {/* Header */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                <span style={{
                  fontSize: '0.8rem',
                  color: 'var(--accent-color)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  fontWeight: 600
                }}>
                  {perfume.category} Collection
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  ★ {perfume.rating.toFixed(1)} / 5.0 Rating
                </span>
              </div>
              <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.2rem',
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                lineHeight: '1.2'
              }}>
                {perfume.name}
              </h2>
            </div>

            {/* Description */}
            <p style={{
              fontSize: '0.9rem',
              color: 'var(--text-muted)',
              lineHeight: '1.7'
            }}>
              {perfume.longDescription}
            </p>

            {/* Fragrance Notes Profile */}
            <div style={{
              borderTop: '1px solid var(--border-color)',
              borderBottom: '1px solid var(--border-color)',
              padding: '1.25rem 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <h4 style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-primary)'
              }}>
                Fragrance Notes Profile
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem'
              }} className="notes-grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-color)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Sparkles size={12} /> TOP NOTES
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-primary)' }}>{perfume.topNotes}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-color)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Droplet size={12} /> HEART NOTES
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-primary)' }}>{perfume.heartNotes}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-color)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <ShieldCheck size={12} /> BASE NOTES
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-primary)' }}>{perfume.baseNotes}</span>
                </div>
              </div>
            </div>

            {/* Sizing & Price selection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-primary)' }}>
                  Select Size
                </span>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--text-primary)' }}>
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
                      borderColor: selectedSize === size ? 'var(--accent-color)' : 'var(--border-color)',
                      backgroundColor: selectedSize === size ? 'var(--bg-secondary)' : 'transparent',
                      color: selectedSize === size ? 'var(--accent-color)' : 'var(--text-primary)',
                      padding: '0.75rem 1.5rem',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'var(--transition-medium)',
                      flex: 1
                    }}
                    className="size-btn"
                  >
                    {size}ml
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Add Button */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'stretch',
              marginTop: '1rem'
            }}>
              {/* Qty adjustment */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid var(--border-color)',
                padding: '0.5rem 1rem'
              }}>
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{
                  fontSize: '0.9rem',
                  minWidth: '40px',
                  textAlign: 'center',
                  fontWeight: 500
                }}>
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.25rem' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Action Buttons */}
              <button 
                onClick={handleAddToCart}
                className="btn-primary"
                style={{
                  flex: 2,
                  backgroundColor: adding ? 'var(--accent-color)' : 'var(--text-primary)',
                  borderColor: adding ? 'var(--accent-color)' : 'var(--text-primary)'
                }}
                disabled={adding}
              >
                {adding ? 'ADDING...' : 'ADD TO CART'}
              </button>

              <button 
                onClick={() => toggleWishlist(perfume.id)}
                style={{
                  border: '1px solid var(--border-color)',
                  backgroundColor: favorited ? 'var(--bg-secondary)' : 'transparent',
                  color: favorited ? 'var(--accent-color)' : 'var(--text-primary)',
                  width: '56px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition-medium)'
                }}
                className="modal-wishlist-btn"
                title="Toggle Wishlist"
              >
                <Heart size={20} fill={favorited ? 'var(--accent-color)' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .size-btn:hover {
          border-color: var(--accent-color) !important;
          color: var(--accent-color) !important;
        }
        .modal-wishlist-btn:hover {
          border-color: var(--accent-color) !important;
          color: var(--accent-color) !important;
        }
        @media (max-width: 900px) {
          .modal-grid {
            grid-template-columns: 1fr !important;
          }
          .modal-info-panel {
            padding: 2rem !important;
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
