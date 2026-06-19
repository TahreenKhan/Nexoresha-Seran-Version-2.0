import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  descriptionMaxWidth?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
  descriptionMaxWidth = '500px'
}) => {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } 
    }
  };

  const dividerVariants = {
    hidden: { width: 0 },
    show: { 
      width: 100, 
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] as any, delay: 0.15 } 
    }
  };


  const isCenter = align === 'center';

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={containerVariants}
      className="luxury-sec-header"
      style={{
        textAlign: align,
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCenter ? 'center' : 'flex-start',
        gap: '0.8rem',
        width: '100%'
      }}
    >
      {/* Eyebrow Label */}
      <motion.span
        variants={itemVariants}
        style={{
          fontSize: '0.75rem',
          color: '#B9915F',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          fontWeight: 600,
          display: 'block'
        }}
      >
        {eyebrow}
      </motion.span>

      {/* Main Title Heading */}
      <motion.h2
        variants={itemVariants}
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.75rem, 5vw, 2.5rem)',
          color: 'var(--text-primary)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          lineHeight: 1.25,
          textShadow: '0 2px 8px rgba(58, 46, 37, 0.04)',
          margin: 0
        }}
      >
        {title}
      </motion.h2>

      {/* Animated Gold Divider Line */}
      <motion.div
        variants={dividerVariants}
        className="luxury-sec-divider"
        style={{
          height: '1px',
          backgroundColor: '#B9915F',
          margin: isCenter ? '0.5rem auto 0 auto' : '0.5rem 0 0 0',
          transition: 'background-color 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      />

      {/* Description Paragraph */}
      {description && (
        <motion.p
          variants={itemVariants}
          style={{
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            maxWidth: descriptionMaxWidth,
            lineHeight: '1.65',
            margin: 0,
            marginTop: '0.4rem'
          }}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
};
