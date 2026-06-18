import React from 'react';
import type { Perfume } from '../data/perfumes';
import { ProductCard } from './ProductCard';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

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
        backgroundColor: '#F2ECE2',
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
          <SectionHeader 
            align="center" 
            eyebrow="NEW RELEASES" 
            title="Latest Arrivals" 
            description="Fresh fragrance drops. Explore the modern essence of boutique alchemy." 
          />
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
