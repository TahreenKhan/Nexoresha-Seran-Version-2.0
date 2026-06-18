import React from 'react';
import { useApp } from '../context/AppContext';

interface CategoryItem {
  name: string;
  filterValue: 'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury';
  image: string;
  tagline: string;
}

export const Categories: React.FC = () => {
  const { navigateTo } = useApp();

  const categories: CategoryItem[] = [
    {
      name: "Men's Collection",
      filterValue: 'Men',
      image: '/men_perfume.png',
      tagline: 'Distinctive, raw sophistication'
    },
    {
      name: "Women's Collection",
      filterValue: 'Women',
      image: '/women_perfume.png',
      tagline: 'Delicate floral and rich amber trails'
    },
    {
      name: "Unisex Collection",
      filterValue: 'Unisex',
      image: '/signature_perfume.png',
      tagline: 'Universal sensory balance'
    },
    {
      name: "Oud Collection",
      filterValue: 'Oud',
      image: '/oud_perfume.png',
      tagline: 'Royal middle-eastern liquid gold'
    },
    {
      name: "Luxury Collection",
      filterValue: 'Luxury',
      image: '/signature_perfume.png',
      tagline: 'Highly concentrated artistic blends'
    },
    {
      name: "Signature Collection",
      filterValue: 'Luxury', // Fallback filter to Luxury/All
      image: '/signature_perfume.png',
      tagline: 'The defining identity of Seran'
    }
  ];

  const handleCategoryClick = (filterValue: string) => {
    // Save to session storage so that the Products page filters load with this category active!
    sessionStorage.setItem('seran_initial_category', filterValue);
    navigateTo('/products');
  };

  return (
    <section 
      id="categories" 
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#E9DFD0',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        {/* Section Headers */}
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
            COLLECTIONS
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Explore Categories
          </h2>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            Discover fragrances crafted for every personality and presence.
          </p>
        </div>

        {/* Categories Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem'
          }} 
          className="categories-grid"
        >
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => handleCategoryClick(cat.filterValue)}
              style={{
                cursor: 'pointer',
                position: 'relative',
                height: '420px',
                overflow: 'hidden',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                transition: 'var(--transition-slow)'
              }}
              className="category-card hover-zoom"
            >
              {/* Image background with very soft overlay */}
              <img 
                src={cat.image} 
                alt={cat.name} 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  zIndex: 1
                }}
              />
              {/* Subtle elegant gradient overlay for text readability */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(to top, rgba(45,45,45,0.7) 0%, rgba(45,45,45,0.2) 50%, rgba(45,45,45,0) 100%)',
                zIndex: 2,
                transition: 'var(--transition-medium)'
              }} className="category-overlay" />

              {/* Text info */}
              <div style={{
                position: 'relative',
                zIndex: 3,
                padding: '2.5rem',
                color: '#FCFCFA',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <span style={{
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: 'var(--accent-color)',
                  fontWeight: 600
                }}>
                  {cat.tagline}
                </span>
                
                <h3 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}>
                  {cat.name}
                </h3>

                <div 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.8rem',
                    marginTop: '0.5rem',
                    transform: 'translateX(-5px)',
                    opacity: 0.9,
                    transition: 'var(--transition-medium)'
                  }}
                  className="explore-link"
                >
                  <span>Explore Collection</span>
                  <span style={{ fontSize: '1rem', transition: 'var(--transition-fast)' }} className="arrow">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .category-card:hover {
          border-color: var(--accent-color);
          box-shadow: var(--shadow-medium);
        }
        .category-card:hover .explore-link {
          transform: translateX(0);
          color: var(--accent-color) !important;
        }
        .category-card:hover .explore-link .arrow {
          transform: translateX(4px);
        }
        .category-card:hover .category-overlay {
          background: linear-gradient(to top, rgba(45,45,45,0.85) 0%, rgba(45,45,45,0.4) 60%, rgba(45,45,45,0) 100%);
        }
        @media (max-width: 992px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 650px) {
          .categories-grid {
            grid-template-columns: 1fr !important;
          }
          .category-card {
            height: 350px !important;
          }
        }
      `}</style>
    </section>
  );
};
