import React, { useState } from 'react';
import { MessageSquare, Mail, MapPin, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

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
    // Simulated contact request submission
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
      style={{
        padding: '7.5rem 0',
        backgroundColor: '#F2ECE2',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '5rem',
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
            CONNECT WITH US
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2.5rem',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Get In Touch
          </h2>
          <p style={{
            fontSize: '0.95rem',
            color: 'var(--text-muted)',
            maxWidth: '500px',
            lineHeight: '1.6'
          }}>
            Reach out to our global concierge desk for bespoke orders or fragrance consultations.
          </p>
        </div>

        {/* Form & Info Flex Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.25fr',
            gap: '5rem',
            alignItems: 'start'
          }}
          className="contact-grid"
        >
          {/* Left Column: Contact Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div>
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.6rem',
                color: 'var(--text-primary)',
                marginBottom: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Boutique Concierge
              </h3>
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                lineHeight: '1.7'
              }}>
                We aim to provide a signature, customized purchasing experience. Feel free to contact our boutique teams directly through any of our access channels below.
              </p>
            </div>

            {/* Concierge Info Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Item: WhatsApp */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent-color)', marginTop: '0.25rem' }}>
                  <MessageSquare size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    WhatsApp Concierge
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {contactInfo.phone}
                  </p>
                </div>
              </div>

              {/* Item: Email */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent-color)', marginTop: '0.25rem' }}>
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Direct Email
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    {contactInfo.email}
                  </p>
                </div>
              </div>

              {/* Item: Location */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent-color)', marginTop: '0.25rem' }}>
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Boutique Location
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem', lineHeight: '1.5', whiteSpace: 'pre-line' }}>
                    {contactInfo.address}
                  </p>
                </div>
              </div>

              {/* Item: Hours */}
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ color: 'var(--accent-color)', marginTop: '0.25rem' }}>
                  <Clock size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Working Hours
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem', lineHeight: '1.5', whiteSpace: 'pre-line' }}>
                    {contactInfo.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div style={{
            border: '1px solid var(--border-color)',
            padding: '3.5rem',
            backgroundColor: 'var(--card-bg)'
          }} className="contact-form-card">
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-row-2">
                <div>
                  <label htmlFor="con-name">Full Name *</label>
                  <input 
                    id="con-name"
                    type="text" 
                    placeholder="e.g. Julian Vane"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
                    style={{ width: '100%' }}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-row-2">
                <div>
                  <label htmlFor="con-phone">Phone Number</label>
                  <input 
                    id="con-phone"
                    type="tel" 
                    placeholder="e.g. +1 555-0199"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
                className="btn-primary" 
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                Send Request
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
        }
        @media (max-width: 576px) {
          .contact-form-card {
            padding: 2rem 1.5rem !important;
          }
          .form-row-2 {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};
