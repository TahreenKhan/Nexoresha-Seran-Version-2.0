import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export const CartDrawer: React.FC = () => {
  const { cart, cartTotal, setCartOpen, updateQuantity, homepageContent } = useApp();

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [setCartOpen]);

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    let message = `Hello Nexoresha Seran,\n\nI would like to place a luxury perfume order from my Private Selection:\n\n`;
    
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}* (${item.size}ml) x ${item.quantity}\n`;
      message += `   Price: ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n\n`;
    });

    message += `*Total Order Value:* ₹${cartTotal.toLocaleString('en-IN')}\n\n`;
    message += `Please confirm my order and connect me with a concierge consultant. Thank you!`;

    const whatsappVal = homepageContent?.socialMedia?.whatsappUrl || '919999999999';
    const cleanNumber = whatsappVal.replace(/^(https:\/\/)?(www\.)?wa\.me\//, '').replace(/[^0-9]/g, '');
    const targetNumber = cleanNumber || '919999999999';

    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/${targetNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'flex-end',
      overflow: 'hidden'
    }}>
      {/* Darkened + Blurred Backdrop */}
      <motion.div 
        onClick={() => setCartOpen(false)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(29, 26, 23, 0.45)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)'
        }}
      />

      {/* Cart Panel Drawer */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 220 }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '460px',
          height: '100%',
          background: 'rgba(253, 250, 244, 0.72)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderLeft: '1px solid rgba(180, 138, 90, 0.25)',
          boxShadow: '-10px 0 40px rgba(47, 41, 35, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 101
        }}
        className="luxury-cart-drawer"
      >
        {/* Header */}
        <div style={{
          padding: '1.75rem 2rem',
          borderBottom: '1px solid rgba(180, 138, 90, 0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(253, 250, 244, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShoppingBag size={18} style={{ color: '#B48A5A' }} />
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.15rem',
              letterSpacing: '0.15em',
              fontWeight: 400,
              color: '#2F2923',
              textTransform: 'uppercase'
            }}>
              YOUR PRIVATE SELECTION
            </h3>
          </div>
          <button 
            onClick={() => setCartOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            className="luxury-cart-close-btn"
            title="Close Drawer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart items list */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '2rem 1.5rem'
        }} className="no-scrollbar">
          {cart.length === 0 ? (
            <div style={{
              height: '90%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.5rem',
              color: 'var(--text-muted)'
            }}>
              <ShoppingBag size={42} strokeWidth={1} style={{ color: 'rgba(180, 138, 90, 0.4)' }} />
              <p style={{ 
                fontFamily: 'var(--font-serif)', 
                fontSize: '0.95rem', 
                fontStyle: 'italic',
                letterSpacing: '0.05em' 
              }}>
                Your private selection is empty.
              </p>
              <button 
                onClick={() => setCartOpen(false)}
                className="luxury-concierge-btn"
                style={{ fontSize: '0.72rem', maxWidth: '220px', height: '44px' }}
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {cart.map((item) => (
                <div 
                  key={`${item.id}-${item.size}`} 
                  className="luxury-cart-item-card"
                  style={{
                    display: 'flex',
                    gap: '1.25rem',
                    padding: '1.25rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.42)',
                    borderRadius: '20px',
                    border: '1px solid rgba(180, 138, 90, 0.12)',
                    boxShadow: '0 4px 16px rgba(47, 41, 35, 0.03)',
                    transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                >
                  {/* Image Container with rounded corners */}
                  <div style={{
                    width: '85px',
                    height: '85px',
                    backgroundColor: 'rgba(242, 236, 226, 0.5)',
                    overflow: 'hidden',
                    border: '1px solid rgba(180, 138, 90, 0.15)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>

                  {/* Info Column */}
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <h4 style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '0.95rem',
                          color: '#2F2923',
                          lineHeight: '1.3',
                          fontWeight: 500
                        }}>
                          {item.name}
                        </h4>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, 0)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#6E6256',
                            fontSize: '0.72rem',
                            textDecoration: 'underline'
                          }}
                          className="luxury-cart-remove-btn"
                        >
                          Remove
                        </button>
                      </div>
                      <p style={{
                        fontSize: '0.72rem',
                        color: '#6E6256',
                        marginTop: '0.25rem',
                        letterSpacing: '0.05em'
                      }}>
                        Size: {item.size}ml
                      </p>
                    </div>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '0.75rem'
                    }}>
                      {/* Quantity circular controls */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="luxury-qty-btn"
                          title="Decrease Quantity"
                        >
                          <Minus size={11} />
                        </button>
                        <span style={{
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 500,
                          color: '#2F2923',
                          minWidth: '18px',
                          textAlign: 'center'
                        }}>
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="luxury-qty-btn"
                          title="Increase Quantity"
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      {/* Gold serif price details */}
                      <span style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.05rem',
                        color: '#B48A5A',
                        fontWeight: 500
                      }}>
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer actions */}
        {cart.length > 0 && (
          <div style={{
            padding: '1.75rem 2rem',
            borderTop: '1px solid rgba(180, 138, 90, 0.15)',
            background: 'rgba(253, 250, 244, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            {/* Subtotal */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#6E6256',
                fontWeight: 500
              }}>
                TOTAL SELECTION
              </span>
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.35rem',
                color: '#2F2923',
                fontWeight: 500
              }}>
                ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <p style={{
              fontSize: '0.7rem',
              color: '#6E6256',
              lineHeight: '1.5',
              textAlign: 'center',
              fontStyle: 'italic'
            }}>
              White-glove temperature-controlled delivery included.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button 
                onClick={handleWhatsAppOrder}
                className="luxury-checkout-btn"
              >
                ORDER VIA WHATSAPP CONCIERGE
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* Scoped CSS styling rules */}
      <style>{`
        .luxury-cart-drawer::-webkit-scrollbar {
          width: 5px;
        }
        .luxury-cart-drawer::-webkit-scrollbar-track {
          background: transparent;
        }
        .luxury-cart-drawer::-webkit-scrollbar-thumb {
          background: rgba(180, 138, 90, 0.15);
          border-radius: 4px;
        }
        .luxury-cart-drawer::-webkit-scrollbar-thumb:hover {
          background: rgba(180, 138, 90, 0.3);
        }

        .luxury-cart-item-card:hover {
          border-color: rgba(180, 138, 90, 0.25) !important;
          box-shadow: 0 8px 24px rgba(47, 41, 35, 0.06) !important;
          transform: translateY(-1px);
        }

        .luxury-cart-remove-btn {
          transition: color 0.3s ease;
        }
        .luxury-cart-remove-btn:hover {
          color: #B48A5A !important;
        }

        .luxury-cart-close-btn {
          color: #6E6256;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        .luxury-cart-close-btn:hover {
          background: rgba(180, 138, 90, 0.08);
          color: #B48A5A;
          transform: rotate(90deg);
        }

        .luxury-qty-btn {
          width: 28px !important;
          height: 28px !important;
          border-radius: 50% !important;
          border: 1px solid rgba(180, 138, 90, 0.45) !important;
          background: transparent !important;
          color: #B48A5A !important;
          cursor: pointer !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1) !important;
          padding: 0 !important;
        }

        .luxury-qty-btn:hover {
          background: #B48A5A !important;
          color: #FFFFFF !important;
          transform: scale(1.08) !important;
          box-shadow: 0 4px 10px rgba(180, 138, 90, 0.2) !important;
        }

        .luxury-concierge-btn {
          width: 100%;
          height: 52px;
          border-radius: 26px;
          background: rgba(255, 255, 255, 0.45) !important;
          border: 1px solid rgba(180, 138, 90, 0.6) !important;
          color: #B48A5A !important;
          font-family: var(--font-sans) !important;
          font-size: 0.78rem !important;
          font-weight: 600 !important;
          letter-spacing: 2px !important;
          text-transform: uppercase !important;
          cursor: pointer !important;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        .luxury-concierge-btn:hover {
          background: rgba(180, 138, 90, 0.08) !important;
          color: #A47B4E !important;
          border-color: rgba(180, 138, 90, 0.9) !important;
          transform: translateY(-2px) scale(1.01) !important;
          box-shadow: 0 8px 20px rgba(180, 138, 90, 0.08) !important;
        }

        .luxury-checkout-btn {
          width: 100%;
          height: 52px;
          border-radius: 26px;
          background: linear-gradient(135deg, #C49A6C, #B48A5A) !important;
          color: #FFFDF9 !important;
          border: none !important;
          font-family: var(--font-sans) !important;
          font-size: 0.78rem !important;
          font-weight: 600 !important;
          letter-spacing: 2px !important;
          text-transform: uppercase !important;
          cursor: pointer !important;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 22px rgba(180, 138, 90, 0.28) !important;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        .luxury-checkout-btn:hover {
          transform: translateY(-2px) scale(1.01) !important;
          box-shadow: 
            0 14px 28px rgba(180, 138, 90, 0.34), 
            0 0 16px rgba(180, 138, 90, 0.2) !important;
        }
      `}</style>
    </div>
  );
};
