import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Perfume } from '../data/perfumes';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, Search, RotateCcw } from 'lucide-react';

interface ProductsProps {
  onViewDetails: (perfume: Perfume) => void;
}

type SortOption = 'Latest' | 'PriceLowToHigh' | 'PriceHighToLow' | 'BestSellers';

export const Products: React.FC<ProductsProps> = ({ onViewDetails }) => {
  const { searchQuery, setSearchQuery, products, collections } = useApp();
  
  // Load initial category if redirected from home page Categories click
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const saved = sessionStorage.getItem('seran_initial_category');
    if (saved) {
      sessionStorage.removeItem('seran_initial_category');
      return saved;
    }
    return 'All';
  });

  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<number[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(20000);
  const [sortBy, setSortBy] = useState<SortOption>('Latest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Available Filter Options
  const categoriesList = ['All', 'Men', 'Women', 'Unisex', 'Oud', 'Luxury'];
  const notesList = ['Woody', 'Floral', 'Fresh', 'Oriental', 'Citrus'];
  const sizesList = [30, 50, 100];

  const handleNoteToggle = (note: string) => {
    setSelectedNotes(prev => 
      prev.includes(note) ? prev.filter(n => n !== note) : [...prev, note]
    );
  };

  const handleSizeToggle = (size: number) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedNotes([]);
    setSelectedSizes([]);
    setMaxPrice(20000);
    setSearchQuery('');
    setSortBy('Latest');
  };

  // Filter & Sort Logic
  const filteredPerfumes = products.filter(perfume => {
    // 0. Hide if hidden
    if (perfume.isHidden) return false;

    // 1. Category filter
    if (selectedCategory !== 'All' && perfume.category !== selectedCategory) {
      return false;
    }

    // 2. Scent Notes filter
    if (selectedNotes.length > 0) {
      const matchesNote = selectedNotes.some(note => 
        perfume.notes.some(pn => pn.toLowerCase() === note.toLowerCase())
      );
      if (!matchesNote) return false;
    }

    // 3. Sizing filter
    if (selectedSizes.length > 0) {
      const matchesSize = selectedSizes.some(size => perfume.sizes.includes(size));
      if (!matchesSize) return false;
    }

    // 4. Price filter (against base price)
    if (perfume.price > maxPrice) {
      return false;
    }

    // 5. Search Bar query matching
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchName = perfume.name.toLowerCase().includes(query);
      const matchDesc = perfume.description.toLowerCase().includes(query);
      const matchNotes = perfume.notes.some(note => note.toLowerCase().includes(query));
      const matchCat = perfume.category.toLowerCase().includes(query);
      
      if (!matchName && !matchDesc && !matchNotes && !matchCat) {
        return false;
      }
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'PriceLowToHigh') {
      return a.price - b.price;
    }
    if (sortBy === 'PriceHighToLow') {
      return b.price - a.price;
    }
    if (sortBy === 'BestSellers') {
      return (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0);
    }
    // 'Latest'
    return (b.isLatest ? 1 : 0) - (a.isLatest ? 1 : 0);
  });

  const activeCollection = collections.find(c => c.filterValue === selectedCategory);

  return (
    <div style={{
      backgroundColor: 'var(--bg-color)',
      padding: '4rem 0 7.5rem 0',
      minHeight: '80vh'
    }} className="animate-fade-in">
      <div className="container">

        {/* Collection Editorial Header */}
        {selectedCategory !== 'All' && activeCollection && (
          <div style={{
            marginBottom: '4rem',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '3rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            animation: 'fadeIn 0.5s ease'
          }}>
            <span style={{
              fontSize: '0.8rem',
              color: 'var(--accent-color)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontWeight: 600
            }}>
              {activeCollection.tagline}
            </span>
            <h1 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '3rem',
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {activeCollection.name}
            </h1>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-muted)',
              maxWidth: '700px',
              lineHeight: '1.8'
            }}>
              {activeCollection.description}
            </p>
          </div>
        )}
        
        {/* Mobile Filter Toggles */}
        <div style={{
          display: 'none',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '1rem'
        }} className="mobile-filter-bar">
          <button 
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'none',
              border: '1px solid var(--border-color)',
              padding: '0.5rem 1rem',
              cursor: 'pointer',
              fontSize: '0.8rem'
            }}
          >
            <SlidersHorizontal size={16} />
            Filters {selectedNotes.length + selectedSizes.length > 0 ? `(${selectedNotes.length + selectedSizes.length})` : ''}
          </button>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {filteredPerfumes.length} Fragrances Found
          </span>
        </div>

        {/* Outer Layout Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '280px 1fr',
          gap: '3.5rem',
          alignItems: 'start'
        }} className="products-layout-grid">
          
          {/* LEFT SIDEBAR FILTERS (Desktop) */}
          <aside style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem',
            position: 'sticky',
            top: '110px'
          }} className={`sidebar-filters ${mobileFiltersOpen ? 'active' : ''}`}>
            
            {/* Search Input inside sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Search Fragrances</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  placeholder="Type scent or note..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: '100%', paddingRight: '2.5rem' }}
                />
                <Search size={16} style={{
                  position: 'absolute',
                  top: '50%',
                  right: '1rem',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }} />
              </div>
            </div>

            {/* Categories */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label>Categories</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {categoriesList.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      textAlign: 'left',
                      background: 'none',
                      border: 'none',
                      padding: '0.25rem 0',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      color: selectedCategory === cat ? 'var(--accent-color)' : 'var(--text-muted)',
                      fontWeight: selectedCategory === cat ? 600 : 400,
                      transition: 'var(--transition-fast)'
                    }}
                    className="filter-category-link"
                  >
                    {cat === 'All' ? 'All Perfumes' : `${cat} Collection`}
                  </button>
                ))}
              </div>
            </div>

            {/* Scent Notes (Multi-select) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label>Fragrance Notes</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {notesList.map(note => (
                  <label key={note} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    textTransform: 'none',
                    letterSpacing: 'normal',
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    marginBottom: 0
                  }}>
                    <input 
                      type="checkbox"
                      checked={selectedNotes.includes(note)}
                      onChange={() => handleNoteToggle(note)}
                      style={{
                        width: '16px',
                        height: '16px',
                        cursor: 'pointer',
                        accentColor: 'var(--accent-color)'
                      }}
                    />
                    {note} Scent
                  </label>
                ))}
              </div>
            </div>

            {/* Sizes (Multi-select) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label>Bottle Size</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {sizesList.map(size => (
                  <label key={size} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    textTransform: 'none',
                    letterSpacing: 'normal',
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    marginBottom: 0
                  }}>
                    <input 
                      type="checkbox"
                      checked={selectedSizes.includes(size)}
                      onChange={() => handleSizeToggle(size)}
                      style={{
                        width: '16px',
                        height: '16px',
                        cursor: 'pointer',
                        accentColor: 'var(--accent-color)'
                      }}
                    />
                    {size}ml Flacon
                  </label>
                ))}
              </div>
            </div>

            {/* Price Slider */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <label style={{ marginBottom: 0 }}>Max Price</label>
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>
                  ₹{maxPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <input 
                type="range"
                min="5000"
                max="20000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{
                  width: '100%',
                  cursor: 'pointer',
                  accentColor: 'var(--accent-color)'
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                <span>₹5,000</span>
                <span>₹20,000</span>
              </div>
            </div>

            {/* Reset Button */}
            <button 
              onClick={resetFilters}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                border: '1px solid var(--border-color)',
                backgroundColor: 'transparent',
                padding: '0.75rem',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                transition: 'var(--transition-medium)'
              }}
              className="reset-filters-btn"
            >
              <RotateCcw size={14} />
              Reset Filters
            </button>
          </aside>

          {/* RIGHT SIDE: PRODUCT GRID & SORTER */}
          <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Header controls (Sorting / Scent count) */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '1.25rem'
            }} className="sorting-bar">
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }} className="desktop-scent-count">
                Showing {filteredPerfumes.length} unique luxury essences
              </span>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <label htmlFor="sorter" style={{ marginBottom: 0, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Sort By
                </label>
                <select
                  id="sorter"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  style={{
                    padding: '0.5rem 2.25rem 0.5rem 1rem',
                    fontSize: '0.8rem',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--card-bg)',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Latest">Latest Drops</option>
                  <option value="PriceLowToHigh">Price: Low to High</option>
                  <option value="PriceHighToLow">Price: High to Low</option>
                  <option value="BestSellers">Best Sellers</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredPerfumes.length === 0 ? (
              <div style={{
                padding: '6rem 2rem',
                textAlign: 'center',
                color: 'var(--text-muted)',
                border: '1px dashed var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.5rem'
              }}>
                <SlidersHorizontal size={40} strokeWidth={1} style={{ color: 'var(--border-color)' }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                  No essences match your selection
                </h3>
                <p style={{ fontSize: '0.85rem', maxWidth: '400px', lineHeight: '1.6' }}>
                  Try adjusting your notes checkboxes, expanding the price range slider, or clearing the search text queries.
                </p>
                <button onClick={resetFilters} className="btn-secondary" style={{ padding: '0.75rem 2rem', fontSize: '0.75rem' }}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid-luxury-products">
                {filteredPerfumes.map(perfume => (
                  <ProductCard 
                    key={perfume.id} 
                    perfume={perfume} 
                    onViewDetails={onViewDetails} 
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <style>{`
        .filter-category-link:hover {
          color: var(--accent-color) !important;
          padding-left: 3px !important;
        }
        .reset-filters-btn:hover {
          border-color: var(--accent-color) !important;
          color: var(--accent-color) !important;
        }
        @media (max-width: 768px) {
          .mobile-filter-bar {
            display: flex !important;
          }
          .desktop-scent-count {
            display: none !important;
          }
          .products-layout-grid {
            grid-template-columns: 1fr !important;
          }
          .sidebar-filters {
            display: none !important;
          }
          .sidebar-filters.active {
            display: flex !important;
            position: fixed !important;
            top: 80px !important;
            left: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            background-color: var(--bg-color) !important;
            z-index: 90 !important;
            padding: 2rem !important;
            overflow-y: auto !important;
          }
          .sorting-bar {
            justify-content: flex-end !important;
          }
        }
      `}</style>
    </div>
  );
};
