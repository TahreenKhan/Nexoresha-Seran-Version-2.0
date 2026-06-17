import React from 'react';
import { PERFUMES } from '../data/perfumes';
import type { Perfume } from '../data/perfumes';
import { ProductCard } from './ProductCard';
import { useApp } from '../context/AppContext';

interface FeaturedCollectionProps {
  onViewDetails: (perfume: Perfume) => void;
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({ onViewDetails }) => {
  const { navigateTo } = useApp();
  const featuredPerfumes = PERFUMES.filter(p => p.isFeatured);

  return (
    <section 
      id="featured" 
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#FCFCFA',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '4rem'
        }} className="section-header-flex">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <span style={{
              fontSize: '0.8rem',
              color: 'var(--accent-color)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontWeight: 600
            }}>
              MOST WANTED
            </span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.5rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              Featured Collection
            </h2>
            <p style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              maxWidth: '500px',
              lineHeight: '1.6'
            }}>
              Our most loved luxury scents. Indulge in timeless olfactory masterpieces.
            </p>
          </div>
          
          <button 
            onClick={() => navigateTo('/products')}
            className="btn-secondary"
            style={{ padding: '0.875rem 2rem', fontSize: '0.75rem' }}
          >
            VIEW ALL PRODUCT DIRECTORY
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid-luxury-products">
          {featuredPerfumes.map((perfume) => (
            <ProductCard 
              key={perfume.id} 
              perfume={perfume} 
              onViewDetails={onViewDetails} 
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .section-header-flex {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 2rem;
            margin-bottom: 2.5rem !important;
          }
          .section-header-flex button {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};
