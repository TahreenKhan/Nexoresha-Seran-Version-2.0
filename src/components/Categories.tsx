import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';

interface CategoryItem {
  name: string;
  filterValue: 'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury';
  image: string;
  number: string;
  statement: string;
  notes: string;
  isLarge: boolean;
}

const CategoryCard: React.FC<{ cat: CategoryItem; onClick: () => void }> = ({ cat, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Normalized coordinates between -0.5 and 0.5
    const px = (x / rect.width) - 0.5;
    const py = (y / rect.height) - 0.5;

    // Subtle luxury 3D tilt limit (4 degrees for feature, 6 degrees for medium)
    const maxTilt = cat.isLarge ? 4 : 6;
    setTilt({
      x: -py * maxTilt,
      y: px * maxTilt
    });

    // Parallax displacement limit (5px for feature, 7px for medium)
    const maxParallax = cat.isLarge ? 5 : 7;
    setParallax({
      x: -px * maxParallax,
      y: -py * maxParallax
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setParallax({ x: 0, y: 0 });
  };

  const reflectionStyle: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 3,
    opacity: isHovered ? 0.22 : 0,
    transition: 'opacity 0.5s ease',
    background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.25) 0%, rgba(244, 233, 215, 0.08) 40%, rgba(255, 255, 255, 0) 70%)`
  };

  const gridClass = cat.isLarge ? 'category-large' : 'category-medium';

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`category-card ${gridClass}`}
      style={{
        cursor: 'pointer',
        position: 'relative',
        height: '500px',
        overflow: 'hidden',
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid rgba(180, 138, 90, 0.15)',
        borderRadius: '20px',
        boxShadow: isHovered 
          ? '0 24px 55px rgba(58, 46, 37, 0.12)' 
          : '0 12px 35px rgba(58, 46, 37, 0.04)',
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${isHovered ? -10 : 0}px)`,
        transition: isHovered
          ? 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease, border-color 0.4s ease'
          : 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s ease, border-color 0.4s ease',
        transformStyle: 'preserve-3d'
      }}
    >
      {/* Background Image with Eased Parallax Scale */}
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
          zIndex: 1,
          transform: isHovered 
            ? `scale(1.08) translate(${parallax.x}px, ${parallax.y}px)` 
            : 'scale(1) translate(0px, 0px)',
          transition: isHovered 
            ? 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)' 
            : 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      />

      {/* Dynamic Overlay Gradient for Readability */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: isHovered
            ? 'linear-gradient(to top, rgba(47, 39, 33, 0.92) 0%, rgba(47, 39, 33, 0.45) 65%, rgba(47, 39, 33, 0) 100%)'
            : 'linear-gradient(to top, rgba(47, 39, 33, 0.75) 0%, rgba(47, 39, 33, 0.3) 50%, rgba(47, 39, 33, 0) 100%)',
          zIndex: 2,
          transition: 'background 0.5s ease'
        }}
      />

      {/* Cursor Tracking Light Reflection */}
      <div style={reflectionStyle} />

      {/* Moving Gold Light Sweep overlay */}
      <div className="gold-sweep-overlay" />

      {/* Category Card Editorial Text Content */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 4,
          padding: '2.5rem',
          color: '#FCF8F2',
          display: 'flex',
          flexDirection: 'column',
          transform: `translateY(${isHovered ? '0px' : '80px'})`,
          transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Luxury Gold Numbering */}
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.25rem',
            color: '#B9915F',
            fontWeight: 500,
            fontStyle: 'italic',
            letterSpacing: '0.05em',
            marginBottom: '0.25rem',
            display: 'block'
          }}
        >
          {cat.number}
        </span>

        {/* Collection Name */}
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: cat.isLarge ? '2.1rem' : '1.75rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            lineHeight: 1.2
          }}
        >
          {cat.name}
        </h3>

        {/* Story details revealed on hover */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            marginTop: '0.75rem'
          }}
        >
          {/* Scent Personality Statement */}
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.05rem',
              color: '#B9915F',
              fontStyle: 'italic',
              opacity: isHovered ? 1 : 0,
              transform: `translateY(${isHovered ? 0 : 15}px)`,
              transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isHovered ? '0.08s' : '0s'
            }}
          >
            {cat.statement}
          </span>

          {/* Olfactory Notes Breakdown */}
          <span
            style={{
              fontSize: '0.8rem',
              color: 'rgba(252, 248, 242, 0.75)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              opacity: isHovered ? 1 : 0,
              transform: `translateY(${isHovered ? 0 : 20}px)`,
              transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isHovered ? '0.16s' : '0s'
            }}
          >
            {cat.notes}
          </span>

          {/* Luxury CTA Discover link */}
          <div
            className="discover-link"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: `translateY(${isHovered ? 0 : 25}px)`,
              transition: 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isHovered ? '0.24s' : '0s'
            }}
          >
            DISCOVER THE COLLECTION →
          </div>
        </div>
      </div>
    </div>
  );
};

export const Categories: React.FC = () => {
  const { navigateTo } = useApp();

  const categories: CategoryItem[] = [
    {
      name: "Signature Collection",
      filterValue: 'Luxury',
      image: '/signature_perfume.png',
      number: '06',
      statement: 'Iconic. Timeless. Distinctive.',
      notes: 'Bergamot | Patchouli | Musk',
      isLarge: true
    },
    {
      name: "Men's Collection",
      filterValue: 'Men',
      image: '/men_perfume.png',
      number: '01',
      statement: 'Bold. Raw. Sophisticated.',
      notes: 'Fresh Vetiver | Black Pepper | Cedarwood',
      isLarge: false
    },
    {
      name: "Women's Collection",
      filterValue: 'Women',
      image: '/women_perfume.png',
      number: '02',
      statement: 'Elegant. Floral. Radiant.',
      notes: 'Rose | White Musk | Amber',
      isLarge: false
    },
    {
      name: "Unisex Collection",
      filterValue: 'Unisex',
      image: '/signature_perfume.png',
      number: '03',
      statement: 'Balanced. Modern. Universal.',
      notes: 'Citrus | Amber | Soft Woods',
      isLarge: false
    },
    {
      name: "Oud Collection",
      filterValue: 'Oud',
      image: '/oud_perfume.png',
      number: '04',
      statement: 'Deep. Rich. Powerful.',
      notes: 'Oud | Saffron | Smoked Woods',
      isLarge: true
    },
    {
      name: "Luxury Collection",
      filterValue: 'Luxury',
      image: '/signature_perfume.png',
      number: '05',
      statement: 'Rare. Artistic. Refined.',
      notes: 'Vanilla | Amber | Exotic Resins',
      isLarge: false
    }
  ];

  const handleCategoryClick = (filterValue: string) => {
    sessionStorage.setItem('seran_initial_category', filterValue);
    navigateTo('/products');
  };

  return (
    <section
      id="categories"
      style={{
        padding: '8.5rem 0',
        backgroundColor: '#E9DFD0',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            textAlign: 'center',
            marginBottom: '5.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              color: '#B9915F',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontWeight: 600
            }}
          >
            DISCOVER YOUR SIGNATURE
          </span>
          <h2
            className="shimmer-headline"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.6rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              lineHeight: 1.2
            }}
          >
            THE HOUSE OF FRAGRANCES
          </h2>
          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              maxWidth: '520px',
              lineHeight: '1.7',
              margin: 0
            }}
          >
            Enter six curated olfactory worlds, each crafted to capture a distinct presence, character, and heritage.
          </p>
        </motion.div>

        {/* Asymmetrical Magazine Grid */}
        <div className="categories-luxury-grid">
          {categories.map((cat, idx) => (
            <CategoryCard
              key={idx}
              cat={cat}
              onClick={() => handleCategoryClick(cat.filterValue)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
