import React, { useState } from 'react';
import { MessageSquare, Mail, MapPin, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SectionHeader } from './SectionHeader';
import { motion } from 'framer-motion';

const ConciergeCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  value: string;
}> = ({ icon, title, value }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ 
        y: -4, 
        backgroundColor: 'rgba(255, 255, 255, 0.8)', 
        borderColor: 'rgba(185, 145, 95, 0.3)', 
        boxShadow: '0 12px 30px rgba(58, 46, 37, 0.08)' 
      }}
      className="concierge-card"
    >
      {/* Luxury Gold-to-Bronze Accent Strip */}
      <div 
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '4px',
          background: 'linear-gradient(to bottom, #D4B27A 0%, #8C6A3C 100%)',
          opacity: isHovered ? 1 : 0.85,
          boxShadow: isHovered ? '0 0 10px rgba(212, 178, 122, 0.6)' : 'none',
          transition: 'opacity 0.3s ease, box-shadow 0.3s ease'
        }}
      />
      {/* Circular Icon Wrapper */}
      <div 
        style={{
          color: '#B9915F',
          backgroundColor: isHovered ? '#FFFFFF' : 'rgba(255, 255, 255, 0.8)',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          border: '1px solid rgba(185, 145, 95, 0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: isHovered ? '0 0 12px rgba(185, 145, 95, 0.2)' : 'none',
          transition: 'background-color 0.3s ease, box-shadow 0.3s ease'
        }}
      >
        {icon}
      </div>
      <div>
        <h4 style={{ 
          fontSize: '0.85rem', 
          fontWeight: 600, 
          color: 'var(--text-primary)', 
          textTransform: 'uppercase', 
          letterSpacing: '0.08em',
          margin: 0
        }}>
          {title}
        </h4>
        <p style={{ 
          fontSize: '0.85rem', 
          color: 'var(--text-muted)', 
          marginTop: '0.35rem', 
          lineHeight: '1.5', 
          whiteSpace: 'pre-line',
          wordBreak: 'break-word',
          overflowWrap: 'break-word',
          margin: 0
        }}>
          {value}
        </p>
      </div>
    </motion.div>
  );
};

export const Contact: React.FC = () => {
  const { homepageContent } = useApp();
  const { contactInfo } = homepageContent;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please fill out all required fields.');
      return;
    }
    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section 
      id="contact" 
      className="contact-section"
      style={{
        backgroundColor: '#F2ECE2',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '5.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <SectionHeader 
            align="center" 
            eyebrow="CONNECT WITH US" 
            title="Get In Touch" 
            description="Reach out to our global concierge desk for bespoke orders or fragrance consultations." 
          />
        </div>

        {/* Form & Info Flex Grid */}
        <div className="contact-grid">
          {/* Left Column: Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.35rem, 4.5vw, 1.65rem)',
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                margin: 0
              }}>
                Boutique Concierge
              </h3>
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                lineHeight: '1.7',
                marginTop: '0.75rem',
                margin: 0
              }}>
                We aim to provide a signature, customized purchasing experience. Feel free to contact our boutique teams directly through any of our access channels below.
              </p>
            </div>

            {/* Concierge Info Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {homepageContent.socialMedia?.whatsappUrl ? (
                <a 
                  href={homepageContent.socialMedia.whatsappUrl.startsWith('http') ? homepageContent.socialMedia.whatsappUrl : `https://wa.me/${homepageContent.socialMedia.whatsappUrl.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  <ConciergeCard 
                    icon={<MessageSquare size={20} strokeWidth={1.5} />}
                    title="WhatsApp Concierge"
                    value={contactInfo.phone}
                  />
                </a>
              ) : (
                <ConciergeCard 
                  icon={<MessageSquare size={20} strokeWidth={1.5} />}
                  title="WhatsApp Concierge"
                  value={contactInfo.phone}
                />
              )}
              <ConciergeCard 
                icon={<Mail size={20} strokeWidth={1.5} />}
                title="Direct Email"
                value={contactInfo.email}
              />
              <ConciergeCard 
                icon={<MapPin size={20} strokeWidth={1.5} />}
                title="Boutique Location"
                value={contactInfo.address}
              />
              <ConciergeCard 
                icon={<Clock size={20} strokeWidth={1.5} />}
                title="Working Hours"
                value={contactInfo.hours}
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div style={{ position: 'relative', width: '100%' }}>
            {/* Ambient Luxury Spotlight Glow */}
            <div 
              style={{
                position: 'absolute',
                top: '-8%',
                left: '-8%',
                right: '-8%',
                bottom: '-8%',
                background: 'radial-gradient(circle, rgba(212, 178, 122, 0.09) 0%, rgba(58, 46, 37, 0.03) 60%, transparent 80%)',
                filter: 'blur(50px)',
                pointerEvents: 'none',
                zIndex: 0
              }}
            />
            <motion.div 
              whileHover={{ 
                y: -4, 
                boxShadow: "0 40px 90px rgba(58, 46, 37, 0.1), 0 15px 45px rgba(58, 46, 37, 0.05)", 
                borderColor: "rgba(212, 178, 122, 0.35)" 
              }}
              style={{
                border: '1px solid rgba(212, 178, 122, 0.20)',
                backgroundColor: 'rgba(252, 248, 242, 0.72)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 30px 70px rgba(58, 46, 37, 0.06), 0 12px 30px rgba(58, 46, 37, 0.03)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
                zIndex: 1
              }} 
              className="contact-form-card"
            >
              {/* Subtle diagonal glass reflection */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '100%',
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 50%)',
                  pointerEvents: 'none',
                  zIndex: 1
                }}
              />

              {/* Subtle Tactile Texture Overlay (3% opacity) */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  opacity: 0.03,
                  backgroundImage: 'radial-gradient(circle, #B9915F 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                  pointerEvents: 'none',
                  zIndex: 2
                }}
              />

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', zIndex: 2 }}>
              <div className="form-row-2">
                <div>
                  <label htmlFor="con-name">Full Name *</label>
                  <input 
                    id="con-name"
                    type="text" 
                    placeholder="e.g. Julian Vane"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="luxury-contact-input"
                    style={{ width: '100%' }}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="con-email">Email Address *</label>
                  <input 
                    id="con-email"
                    type="email" 
                    placeholder="e.g. julian@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="luxury-contact-input"
                    style={{ width: '100%' }}
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div>
                  <label htmlFor="con-phone">Phone Number</label>
                  <input 
                    id="con-phone"
                    type="tel" 
                    placeholder="e.g. +1 555-0199"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="luxury-contact-input"
                    style={{ width: '100%' }}
                  />
                </div>
                <div>
                  <label htmlFor="con-sub">Subject</label>
                  <input 
                    id="con-sub"
                    type="text" 
                    placeholder="e.g. Bespoke Consultation"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="luxury-contact-input"
                    style={{ width: '100%' }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="con-msg">Your Message *</label>
                <textarea 
                  id="con-msg"
                  rows={5}
                  placeholder="Tell us how we can assist you..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="luxury-contact-input"
                  style={{ width: '100%', resize: 'vertical' }}
                  required
                />
              </div>

              {submitted && (
                <div style={{
                  color: '#2E7D32',
                  backgroundColor: '#E8F5E9',
                  padding: '1rem',
                  fontSize: '0.85rem',
                  textAlign: 'center',
                  border: '1px solid #C8E6C9'
                }}>
                  Thank you! Your message has been sent. Our concierge will contact you shortly.
                </div>
              )}

              <button 
                type="submit" 
                className="btn-luxury-submit" 
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                Send Request
              </button>
            </form>
          </motion.div>
        </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          padding: 9rem 0 8.5rem 0;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.45fr;
          gap: 5.5rem;
          align-items: start;
        }

        .concierge-card {
          background-color: rgba(252, 248, 242, 0.65);
          border: 1px solid rgba(185, 145, 95, 0.12);
          border-radius: 20px;
          padding: 1.5rem 1.5rem 1.5rem 1.75rem;
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          box-shadow: 0 8px 24px rgba(58, 46, 37, 0.03);
          transition: border-color 0.4s ease, box-shadow 0.4s ease, background-color 0.4s ease;
          cursor: default;
          position: relative;
          overflow: hidden;
        }

        .contact-form-card {
          padding: 3.5rem;
          border-radius: 28px;
        }

        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .luxury-contact-input {
          background-color: rgba(255, 255, 255, 0.5) !important;
          border: 1px solid rgba(185, 145, 95, 0.15) !important;
          border-radius: 16px !important;
          padding: 1rem 1.25rem !important;
          font-family: var(--font-sans) !important;
          font-size: 0.9rem !important;
          color: var(--text-primary) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
          box-shadow: inset 0 1px 4px rgba(58, 46, 37, 0.02) !important;
          outline: none !important;
        }
        .luxury-contact-input:focus {
          background-color: #FFFFFF !important;
          border-color: #B9915F !important;
          box-shadow: 0 0 15px rgba(185, 145, 95, 0.15), inset 0 1px 4px rgba(58, 46, 37, 0.02) !important;
        }

        .btn-luxury-submit {
          position: relative !important;
          overflow: hidden !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          background: linear-gradient(135deg, #1A1411 0%, #34261D 50%, #241B16 100%) !important;
          color: #FCF8F2 !important;
          border: 1px solid #B9915F !important;
          border-radius: 18px !important;
          padding: 1.1rem 3rem !important;
          font-family: var(--font-sans) !important;
          font-weight: 500 !important;
          font-size: 0.8rem !important;
          letter-spacing: 0.2em !important;
          text-transform: uppercase !important;
          cursor: pointer !important;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
          box-shadow: 0 4px 15px rgba(58, 46, 37, 0.1) !important;
          outline: none !important;
        }
        .btn-luxury-submit:hover {
          background: linear-gradient(135deg, #251D19 0%, #463428 50%, #32251F 100%) !important;
          box-shadow: 0 8px 30px rgba(199, 160, 108, 0.35), 0 0 15px rgba(199, 160, 108, 0.15) !important;
          transform: translateY(-3px) !important;
        }
        .btn-luxury-submit::after {
          content: '' !important;
          position: absolute !important;
          top: 0 !important;
          left: -150% !important;
          width: 100% !important;
          height: 100% !important;
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.16) 50%,
            rgba(255, 255, 255, 0) 100%
          ) !important;
          transform: skewX(-25deg) !important;
        }
        .btn-luxury-submit:hover::after {
          animation: luxuryShine 1.5s cubic-bezier(0.16, 1, 0.3, 1) infinite !important;
        }
        .btn-luxury-submit:active {
          transform: translateY(0px) scale(0.98) !important;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 3.5rem !important;
          }
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 4.5rem 0 4rem 0 !important;
          }
          .contact-grid {
            gap: 2.5rem !important;
          }
          .contact-form-card {
            padding: 2.5rem 2rem !important;
            border-radius: 24px !important;
          }
          .form-row-2 {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 576px) {
          .contact-form-card {
            padding: 2rem 1.5rem !important;
            border-radius: 20px !important;
          }
        }

        @media (max-width: 480px) {
          .contact-grid {
            gap: 2rem !important;
          }
          .concierge-card {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.75rem !important;
            padding: 1.25rem !important;
          }
          .contact-form-card {
            padding: 1.75rem 1.25rem !important;
          }
          .btn-luxury-submit {
            padding: 0.95rem 2rem !important;
            font-size: 0.75rem !important;
            letter-spacing: 0.15em !important;
            border-radius: 16px !important;
          }
        }
      `}</style>
    </section>
  );
};
