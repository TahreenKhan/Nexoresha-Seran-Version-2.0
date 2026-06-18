import React from 'react';
import type { Perfume } from '../data/perfumes';
import { ProductCard } from './ProductCard';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';

interface FeaturedCollectionProps {
  onViewDetails: (perfume: Perfume) => void;
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({ onViewDetails }) => {
  const { navigateTo, products } = useApp();
  const featuredPerfumes = products.filter(p => p.isFeatured && !p.isHidden);

  return (
    <section 
      id="featured" 
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#F2ECE2',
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
          <div style={{ flex: 1, marginRight: '2rem' }}>
            <SectionHeader 
              align="left" 
              eyebrow="MOST WANTED" 
              title="Featured Collection" 
              description="Our most loved luxury scents. Indulge in timeless olfactory masterpieces." 
            />
          </div>
          
          <button 
            onClick={() => navigateTo('/products')}
            className="btn-secondary"
            style={{ padding: '0.875rem 2rem', fontSize: '0.75rem', flexShrink: 0 }}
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
