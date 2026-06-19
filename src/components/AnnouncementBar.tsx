import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Megaphone, X } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const { announcements } = useApp();
  const activeAnnouncements = announcements.filter((a) => a.isActive);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (activeAnnouncements.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeAnnouncements.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [activeAnnouncements.length]);

  if (!isVisible || activeAnnouncements.length === 0) return null;

  const current = activeAnnouncements[currentIndex];

  return (
    <div 
      className="announcement-bar-container"
      style={{
        backgroundColor: '#EAE6DF',
        borderBottom: '1px solid #E2E2DD',
        position: 'relative',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      <div 
        className="announcement-bar-text"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textTransform: 'uppercase',
          color: '#2D2D2D',
          fontWeight: 500,
          textAlign: 'center',
          whiteSpace: 'nowrap'
        }}
      >
        <Megaphone size={11} strokeWidth={2} style={{ color: '#A67C52', flexShrink: 0 }} />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="announcement-bar-message"
          >
            <span style={{ color: '#A67C52', fontWeight: 600, marginRight: '0.5rem' }}>
              [{current.type}]
            </span>
            {current.message}
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={() => setIsVisible(false)}
        style={{
          position: 'absolute',
          right: '1rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: '#6D6D6D',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        title="Dismiss"
      >
        <X size={14} strokeWidth={1.5} />
      </button>
    </div>
  );
};
