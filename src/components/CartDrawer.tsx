import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { cart, cartTotal, isCartOpen, setCartOpen, updateQuantity } = useApp();

  if (!isCartOpen) return null;

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    let message = `Hello Nexoresha Seran,\n\nI would like to place a luxury perfume order:\n\n`;
    
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}* (${item.size}ml) x ${item.quantity}\n`;
      message += `   Price: ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n\n`;
    });

    message += `*Total Order Value:* ₹${cartTotal.toLocaleString('en-IN')}\n\n`;
    message += `Please confirm my order and guide me with the next steps. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const whatsappNumber = '919999999999'; // Simulated WhatsApp boutique line
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, '_blank');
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
      animation: 'fadeIn 0.3s ease'
    }}>
      {/* Dark backdrop */}
      <div 
        onClick={() => setCartOpen(false)}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(45, 45, 45, 0.4)',
          backdropFilter: 'blur(3px)'
        }}
      />

      {/* Cart Panel Drawer */}
      <div 
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '450px',
          height: '100%',
          backgroundColor: '#FCFCFA',
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 101,
          animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.75rem 2rem',
          borderBottom: '1px solid #E2E2DD',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShoppingBag size={20} />
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              letterSpacing: '0.05em'
            }}>
              YOUR CART
            </h3>
          </div>
          <button 
            onClick={() => setCartOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart items list */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '2rem'
        }} className="no-scrollbar">
          {cart.length === 0 ? (
            <div style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.5rem',
              color: 'var(--text-muted)'
            }}>
              <ShoppingBag size={48} strokeWidth={1} style={{ color: 'var(--border-color)' }} />
              <p style={{ fontSize: '0.9rem', letterSpacing: '0.05em' }}>
                Your cart is currently empty.
              </p>
              <button 
                onClick={() => setCartOpen(false)}
                className="btn-primary"
                style={{ fontSize: '0.75rem', padding: '0.75rem 2rem' }}
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {cart.map((item) => (
                <div 
                  key={`${item.id}-${item.size}`} 
                  style={{
                    display: 'flex',
                    gap: '1.25rem',
                    paddingBottom: '1.5rem',
                    borderBottom: '1px solid #E2E2DD'
                  }}
                >
                  {/* Image */}
                  <div style={{
                    width: '90px',
                    height: '90px',
                    backgroundColor: 'var(--bg-secondary)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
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

                  {/* Info */}
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h4 style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1rem',
                          color: 'var(--text-primary)'
                        }}>
                          {item.name}
                        </h4>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, 0)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-muted)',
                            fontSize: '0.75rem',
                            textDecoration: 'underline'
                          }}
                        >
                          Remove
                        </button>
                      </div>
                      <p style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        marginTop: '0.25rem'
                      }}>
                        Size: {item.size}ml
                      </p>
                    </div>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '1rem'
                    }}>
                      {/* Quantity Selector */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid var(--border-color)',
                        padding: '0.25rem'
                      }}>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: '0.25rem' }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{
                          fontSize: '0.8rem',
                          minWidth: '24px',
                          textAlign: 'center'
                        }}>
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: '0.25rem' }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* Price */}
                      <span style={{
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        color: 'var(--text-primary)'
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
            padding: '2rem',
            borderTop: '1px solid #E2E2DD',
            backgroundColor: '#FCFCFA',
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
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)'
              }}>
                Subtotal
              </span>
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.4rem',
                color: 'var(--text-primary)'
              }}>
                ₹{cartTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <p style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              lineHeight: '1.5',
              textAlign: 'center'
            }}>
              Shipping and taxes calculated at checkout.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button 
                onClick={handleWhatsAppOrder}
                className="btn-accent"
                style={{ width: '100%', fontSize: '0.75rem', letterSpacing: '0.15em' }}
              >
                ORDER VIA WHATSAPP
              </button>
              
              <button 
                onClick={() => alert('Proceeding to luxury direct checkout gateway...')}
                className="btn-primary"
                style={{ width: '100%', fontSize: '0.75rem', letterSpacing: '0.15em' }}
              >
                CHECKOUT SECURELY
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
