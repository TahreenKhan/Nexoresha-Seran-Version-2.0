import React, { useState } from 'react';
import { useApp, type Order } from '../context/AppContext';
import { X, Search, CheckCircle, Package, Truck, Compass, Award, Calendar, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface OrderTrackingProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrderId?: string;
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ isOpen, onClose, initialOrderId = '' }) => {
  const { orders } = useApp();
  const [searchId, setSearchId] = useState(initialOrderId);
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const order = orders.find(
      (o) => o.id.trim().toUpperCase() === searchId.trim().toUpperCase()
    );
    setTrackedOrder(order || null);
  };

  // Define tracking steps
  const steps: { label: Order['status']; icon: any; desc: string }[] = [
    { label: 'Order Received', icon: Calendar, desc: 'Maison has accepted the order details' },
    { label: 'Packed', icon: Package, desc: 'Fragrances are wrapped in soft-linen casing' },
    { label: 'Processing', icon: Compass, desc: 'Artisanal inventory verification complete' },
    { label: 'Dispatched', icon: Truck, desc: 'Shipment has departed the Paris dispatch base' },
    { label: 'Out For Delivery', icon: Truck, desc: 'Local temperature-controlled white glove transit' },
    { label: 'Delivered', icon: Award, desc: 'Hand-delivered to the collector' }
  ];

  // Helper to find step index
  const getStepIndex = (status: Order['status']) => {
    if (status === 'Cancelled') return -1;
    return steps.findIndex((step) => step.label === status);
  };

  const activeIndex = trackedOrder ? getStepIndex(trackedOrder.status) : -1;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(45, 45, 45, 0.4)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1.5rem'
    }}>
      {/* Backdrop close */}
      <div onClick={onClose} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }} />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        style={{
          backgroundColor: '#FCFCFA',
          border: '1px solid #A67C52',
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '3rem 2.5rem',
          position: 'relative',
          boxShadow: '0 25px 60px rgba(45, 45, 45, 0.15)'
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#6D6D6D'
          }}
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{
            fontSize: '0.75rem',
            letterSpacing: '0.25em',
            color: '#A67C52',
            fontWeight: 600,
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '0.5rem'
          }}>
            Maison Logistics Desk
          </span>
          <h3 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2rem',
            color: '#2D2D2D',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Track Your Essence
          </h3>
          <div style={{ width: '40px', height: '1px', backgroundColor: '#A67C52', margin: '1rem auto' }} />
        </div>

        {/* Search Input bar */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <input
              type="text"
              placeholder="Enter Order ID (e.g. SERAN-84920)"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              required
              style={{
                width: '100%',
                paddingLeft: '2.75rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E2DD',
                fontSize: '0.9rem',
                textTransform: 'uppercase'
              }}
            />
            <Search size={16} style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#6D6D6D'
            }} />
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '0.75rem' }}>
            FIND
          </button>
        </form>

        <AnimatePresence mode="wait">
          {searched && trackedOrder && (
            <motion.div
              key="order-found"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
            >
              {/* Order summary info bar */}
              <div style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E2DD',
                padding: '1.5rem',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1.5rem'
              }} className="tracking-summary-grid">
                <div>
                  <p style={{ fontSize: '0.7rem', color: '#6D6D6D', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Collector Profile</p>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#2D2D2D', marginTop: '0.2rem' }}>{trackedOrder.customerName}</p>
                  <p style={{ fontSize: '0.8rem', color: '#6D6D6D' }}>{trackedOrder.customerEmail}</p>
                </div>
                <div style={{ textAlign: 'right' }} className="tracking-summary-right">
                  <p style={{ fontSize: '0.7rem', color: '#6D6D6D', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Order Date & Value</p>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#2D2D2D', marginTop: '0.2rem' }}>{trackedOrder.date}</p>
                  <p style={{ fontSize: '0.85rem', color: '#A67C52', fontWeight: 600 }}>₹{trackedOrder.total.toLocaleString('en-IN')}</p>
                </div>
              </div>

              {/* Status Section */}
              {trackedOrder.status === 'Cancelled' ? (
                <div style={{
                  backgroundColor: 'rgba(211, 47, 47, 0.04)',
                  border: '1px solid rgba(211, 47, 47, 0.15)',
                  padding: '2rem',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#D32F2F'
                }}>
                  <AlertCircle size={32} strokeWidth={1.5} />
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Order Cancelled
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: '#6D6D6D', maxWidth: '400px' }}>
                    This transaction has been cancelled. If this is an error, please reach out to our Boutique Concierge immediately.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <h4 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: '#2D2D2D',
                    borderBottom: '1px solid #E2E2DD',
                    paddingBottom: '0.75rem'
                  }}>
                    Logistics Timeline
                  </h4>

                  {/* Vertical Timeline */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative', paddingLeft: '1rem' }}>
                    {steps.map((step, idx) => {
                      const isCompleted = idx <= activeIndex;
                      const isCurrent = idx === activeIndex;
                      const Icon = step.icon;

                      return (
                        <div key={idx} style={{ display: 'flex', gap: '1.5rem', position: 'relative', paddingBottom: '1.5rem' }}>
                          {/* Timeline connector line */}
                          {idx < steps.length - 1 && (
                            <div style={{
                              position: 'absolute',
                              left: '14px',
                              top: '28px',
                              bottom: 0,
                              width: '1px',
                              backgroundColor: isCompleted && idx < activeIndex ? '#A67C52' : '#E2E2DD',
                              zIndex: 1
                            }} />
                          )}

                          {/* Node Icon */}
                          <div style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            backgroundColor: isCurrent ? '#FCFCFA' : (isCompleted ? '#A67C52' : '#FFFFFF'),
                            border: `1px solid ${isCompleted ? '#A67C52' : '#E2E2DD'}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 2,
                            color: isCurrent ? '#A67C52' : (isCompleted ? '#FFFFFF' : '#6D6D6D'),
                            boxShadow: isCurrent ? '0 0 10px rgba(166, 124, 82, 0.2)' : 'none'
                          }}>
                            {isCompleted && !isCurrent ? <CheckCircle size={14} fill="#A67C52" color="#FFFFFF" /> : <Icon size={14} strokeWidth={isCurrent ? 2 : 1.5} />}
                          </div>

                          {/* Detail Texts */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                            <p style={{
                              fontSize: '0.85rem',
                              fontWeight: isCompleted ? 600 : 500,
                              color: isCompleted ? '#2D2D2D' : '#6D6D6D',
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em'
                            }}>
                              {step.label}
                              {isCurrent && (
                                <span style={{
                                  marginLeft: '0.75rem',
                                  fontSize: '0.65rem',
                                  backgroundColor: '#EAE6DF',
                                  color: '#A67C52',
                                  padding: '0.15rem 0.5rem',
                                  fontWeight: 600,
                                  borderRadius: '2px'
                                }}>
                                  IN TRANSIT
                                </span>
                              )}
                            </p>
                            <p style={{ fontSize: '0.75rem', color: '#6D6D6D' }}>
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Items Summary */}
              <div style={{
                border: '1px solid #E2E2DD',
                padding: '1.5rem',
                backgroundColor: '#FFFFFF',
              }}>
                <h5 style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid #E2E2DD', paddingBottom: '0.5rem' }}>
                  Olfactory Cargo
                </h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {trackedOrder.items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'cover', border: '1px solid #E2E2DD' }} />
                        <div>
                          <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#2D2D2D' }}>{item.name}</p>
                          <p style={{ fontSize: '0.75rem', color: '#6D6D6D' }}>{item.size}ml Flacon × {item.quantity}</p>
                        </div>
                      </div>
                      <span style={{ fontSize: '0.85rem', color: '#6D6D6D' }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {searched && !trackedOrder && (
            <motion.div
              key="order-not-found"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                textAlign: 'center',
                padding: '3rem 2rem',
                color: '#6D6D6D',
                border: '1px dashed #E2E2DD',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}
            >
              <AlertCircle size={24} style={{ color: '#A67C52' }} />
              <p style={{ fontSize: '0.9rem', fontWeight: 500, color: '#2D2D2D' }}>Order Reference Not Found</p>
              <p style={{ fontSize: '0.8rem', maxWidth: '380px', lineHeight: '1.6' }}>
                We could not find any dispatch details matching reference <strong>"{searchId.toUpperCase()}"</strong> in the Maison logs. Please double check the ID.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
