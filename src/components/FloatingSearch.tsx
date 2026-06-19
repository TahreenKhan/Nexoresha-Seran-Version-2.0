import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search } from 'lucide-react';

export const FloatingSearch: React.FC = () => {
  const { searchQuery, setSearchQuery, navigateTo } = useApp();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [isFocused, setIsFocused] = useState(false);

  // Sync with global search query if it changes externally
  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localQuery);
    navigateTo('/products');
  };

  return (
    <>
      <div className="luxury-search-outer-wrapper">
        <form 
          onSubmit={handleSubmit}
          className={`luxury-search-container luxury-search-float ${isFocused ? 'is-focused' : ''}`}
        >
          <div className="luxury-search-input-wrapper">
            <Search 
              size={22} 
              className="luxury-search-icon" 
              style={{ 
                color: '#B48A5A', 
                flexShrink: 0,
                transition: 'transform 0.4s ease'
              }} 
            />
            <input
              type="text"
              placeholder="Search premium fragrances (Oud, Rose, Vanilla...)"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="luxury-search-input"
            />
          </div>
          <button type="submit" className="luxury-search-btn">
            SEARCH
          </button>
        </form>
      </div>

      <style>{`
        .luxury-search-outer-wrapper {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%) translateY(-50%);
          width: 100%;
          display: flex;
          justifyContent: center;
          z-index: 40;
          padding: 0 2rem;
          pointer-events: none;
        }

        .luxury-search-container {
          pointer-events: auto;
          width: 80%;
          max-width: 1400px;
          height: 86px;
          border-radius: 28px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          overflow: hidden;
          background: rgba(255, 248, 238, 0.62);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(180, 138, 90, 0.28);
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.55), 
            0 20px 60px rgba(47, 41, 35, 0.12), 
            0 8px 24px rgba(47, 41, 35, 0.06);
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .luxury-search-container.is-focused {
          background: rgba(255, 248, 238, 0.75);
          border-color: rgba(180, 138, 90, 0.55);
          box-shadow: 
            inset 0 1px 0 rgba(255, 255, 255, 0.55), 
            0 20px 60px rgba(47, 41, 35, 0.16), 
            0 8px 24px rgba(47, 41, 35, 0.08), 
            0 0 0 2px rgba(180, 138, 90, 0.18);
        }

        .luxury-search-input-wrapper {
          display: flex;
          align-items: center;
          flex: 1;
          padding-left: 12px;
        }

        .luxury-search-input {
          flex: 1;
          background: transparent !important;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
          font-family: var(--font-serif);
          font-size: 21px;
          color: #2F2923;
          padding-left: 16px !important;
          height: 100%;
        }

        .luxury-search-input::placeholder {
          color: rgba(110, 98, 86, 0.75);
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 19px;
        }

        .luxury-search-btn {
          height: 58px;
          padding: 0 2.5rem;
          border-radius: 20px;
          background: linear-gradient(135deg, #C49A6C, #B48A5A);
          color: #FFFDF9;
          border: none;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(180, 138, 90, 0.28);
          transition: all 0.35s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .luxury-search-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 14px 28px rgba(180, 138, 90, 0.34);
        }

        .luxury-search-btn:active {
          transform: translateY(0) scale(1);
        }

        /* Hover animation on search icon inside container */
        .luxury-search-container:hover .luxury-search-icon {
          transform: scale(1.08);
        }

        /* Tablet Width Styling */
        @media (max-width: 1024px) {
          .luxury-search-container {
            width: 90%;
          }
        }

        /* Mobile Layout Stacking */
        @media (max-width: 768px) {
          .luxury-search-outer-wrapper {
            padding: 0 1rem;
          }

          .luxury-search-container {
            height: auto;
            flex-direction: column;
            align-items: stretch;
            padding: 16px;
            border-radius: 24px;
            gap: 16px;
          }

          .luxury-search-input-wrapper {
            padding-left: 4px;
          }

          .luxury-search-input {
            font-size: 18px;
            padding-left: 10px !important;
          }

          .luxury-search-input::placeholder {
            font-size: 16px;
          }

          .luxury-search-btn {
            height: 52px;
            width: 100%;
            border-radius: 16px;
          }
        }
      `}</style>
    </>
  );
};
