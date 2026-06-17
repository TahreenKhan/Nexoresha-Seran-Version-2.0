import React from 'react';
import type { Perfume } from '../data/perfumes';
import { ProductCard } from './ProductCard';
import { useApp } from '../context/AppContext';

interface LatestArrivalsProps {
  onViewDetails: (perfume: Perfume) => void;
}

export const LatestArrivals: React.FC<LatestArrivalsProps> = ({ onViewDetails }) => {
  const { products } = useApp();
  const latestPerfumes = products.filter(p => p.isLatest && !p.isHidden);

  return (
    <section 
      id="latest" 
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#FCFCFA',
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
            NEW RELEASES
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Latest Arrivals
          </h2>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            Fresh fragrance drops. Explore the modern essence of boutique alchemy.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid-luxury-products">
          {latestPerfumes.map((perfume) => (
            <ProductCard 
              key={perfume.id} 
              perfume={perfume} 
              onViewDetails={onViewDetails} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};
