import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { submitInquiry } from '../services/siteService';
import { useSiteData } from '../context/SiteDataContext';
import CustomSelect from '../components/CustomSelect';
import './ContactPage.css';

const ContactPage = () => {
  const { content } = useSiteData();
  const contact = content?.contact || {};
  const contactPage = content?.contactPage || {};
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    setSubmitted(false);
    try {
      await submitInquiry({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'General Inquiry',
        message: formData.message,
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitError(err.message || 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="cp-root">
      <Navbar />

      {/* Hero */}
      <section
        className="cp-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 28, 62, 0.88) 0%, rgba(7, 34, 72, 0.56) 50%, rgba(10, 42, 86, 0.16) 100%), url('/img/bg.png')`,
        }}
      >
        <svg
          className="cp-hero-decor"
          viewBox="0 0 1440 224"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,72 96,224 0,224" fill="#06224a" opacity="0.95" />
          <polygon points="0,120 76,224 0,224" fill="#ff7900" />
        </svg>

        <div className="cp-container cp-hero-content">
          <div className="cp-crumb">
            <Link to="/">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5z"
                  fill="#ffffff"
                />
              </svg>
              Home
            </Link>
            <span>&rsaquo;</span>
            <span>Contact Us</span>
          </div>

          <h1>
            Contact <span>Us</span>
          </h1>
          <p>{contactPage.heroSubtitle || "We're here to help. Get in touch with us!"}</p>
          <div className="cp-hero-rule" />
        </div>
      </section>

      {/* Main Content */}
      <main className="cp-main-bg">
        <svg
          className="cp-bg-svg"
          viewBox="0 0 1440 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="cpWave1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e8f1fc" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cpWave2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#eef4fc" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#f6faff" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,220 C1120,290 820,160 440,250 C220,305 90,280 0,310 Z"
            fill="url(#cpWave1)"
          />
          <path
            d="M0,710 C280,640 620,770 980,690 C1220,635 1350,590 1440,570 L1440,1000 L0,1000 Z"
            fill="url(#cpWave2)"
          />
        </svg>

        {/* Top 3 Info Cards */}
        <section className="cp-info-strip">
          <div className="cp-container cp-info-grid">
            <div className="cp-info-card">
              <div className="cp-info-ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z"
                    fill="#ff7900"
                  />
                </svg>
              </div>
              <div>
                <h3>Call Us</h3>
                <strong>{contact.phone || '+91 90232 60875'}</strong>
                <span>{contact.phoneHours || 'Mon - Sat: 9AM - 7PM'}</span>
              </div>
            </div>

            <div className="cp-info-card">
              <div className="cp-info-ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" fill="#ff7900" />
                  <path d="M4 7l8 6 8-6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3>Email Us</h3>
                <strong>{contact.email || 'sanmatisolution@gmail.com'}</strong>
                <span>{contact.emailNote || 'We reply within 24hrs'}</span>
              </div>
            </div>

            <div className="cp-info-card">
              <div className="cp-info-ico">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 21s7-6.2 7-11.5A7 7 0 1 0 5 9.5C5 14.8 12 21 12 21z"
                    fill="#ff7900"
                  />
                  <circle cx="12" cy="9.5" r="2.5" fill="#ffffff" />
                </svg>
              </div>
              <div>
                <h3>Our Location</h3>
                <span>
                  {contact.address
                    ? `${contact.address}, ${contact.addressCountry || 'Gujarat, India'}`
                    : 'A/321, Sun Trade Center, Near Gujarat Gas, Char Rasta, Vapi - 396195, Gujarat'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Details + Send Us a Message */}
        <section className="cp-contact-sec">
          <div className="cp-container cp-contact-grid">
            <div>
              <span className="cp-pill">
                <i />
                Get In Touch
              </span>
              <h2 className="cp-heading">
                We&apos;d Love to Hear
                <br />
                From <span>You</span>
              </h2>
              <p className="cp-sub">
                Have a project in mind? Need expert advice? Our team is ready to assist you.
              </p>

              <div className="cp-detail-list">
                <div className="cp-detail-item">
                  <div className="cp-detail-ico">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 21s7-6.2 7-11.5A7 7 0 1 0 5 9.5C5 14.8 12 21 12 21z"
                        stroke="#09264f"
                        strokeWidth="2"
                      />
                      <circle cx="12" cy="9.5" r="2.2" fill="#09264f" />
                    </svg>
                  </div>
                  <div>
                    <strong>Our Office</strong>
                    <span>
                      {contact.address
                        ? `${contact.address}, ${contact.addressCountry || 'Gujarat, India'}`
                        : 'A/321, Sun Trade Center, Near Gujarat Gas, Char Rasta, Vapi - 396195, Gujarat, India'}
                    </span>
                  </div>
                </div>

                <div className="cp-detail-item">
                  <div className="cp-detail-ico">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z"
                        fill="#09264f"
                      />
                    </svg>
                  </div>
                  <div>
                    <strong>Call Us</strong>
                    <span>{contact.phone || '+91 90232 60875'}</span>
                  </div>
                </div>

                <div className="cp-detail-item">
                  <div className="cp-detail-ico">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="#09264f" />
                      <path d="M4 7l8 6 8-6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <strong>Email Us</strong>
                    <span>{contact.email || 'sanmatisolution@gmail.com'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="cp-form-card">
              <h3 className="cp-form-title">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M21 3L3 11l7 3.5L21 3z" fill="#ff7900" />
                  <path d="M10 14.5L13.5 21L21 3L10 14.5z" fill="#e56800" />
                </svg>
                Send Us a Message
              </h3>

              <form className="cp-form" onSubmit={handleSubmit}>
                <div className="cp-field">
                  <label htmlFor="cp-name">
                    Your Name <span>*</span>
                  </label>
                  <input
                    id="cp-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="cp-field">
                  <label htmlFor="cp-email">
                    Email Address <span>*</span>
                  </label>
                  <input
                    id="cp-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="cp-field">
                  <label htmlFor="cp-subject">Subject</label>
                  <CustomSelect
                    id="cp-subject"
                    value={formData.subject}
                    placeholder="Select subject"
                    onChange={(val) => setFormData((prev) => ({ ...prev, subject: val }))}
                    options={[
                      { value: '', label: 'Select subject' },
                      { value: 'Web Development', label: 'Web Development' },
                      { value: 'Mobile App Development', label: 'Mobile App Development' },
                      { value: 'E-commerce Solutions', label: 'E-commerce Solutions' },
                      { value: 'Cloud Services', label: 'Cloud Services' },
                      { value: 'UI/UX Design', label: 'UI/UX Design' },
                      { value: 'IT Support & Maintenance', label: 'IT Support & Maintenance' },
                    ]}
                  />
                </div>

                <div className="cp-field">
                  <label htmlFor="cp-message">
                    Your Message <span>*</span>
                  </label>
                  <textarea
                    id="cp-message"
                    name="message"
                    rows="4"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {submitted && (
                  <div className="cp-status-msg">
                    Thank you! Your message has been received. Our team will contact you shortly.
                  </div>
                )}

                {submitError && (
                  <div className="cp-status-msg" style={{ background: '#fef2f2', color: '#b91c1c' }}>
                    {submitError}
                  </div>
                )}

                <button type="submit" className="cp-submit-btn" disabled={submitting}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M21 3L3 11l7 3.5L21 3z" fill="#ffffff" />
                    <path d="M10 14.5L13.5 21L21 3L10 14.5z" fill="#ffe1c4" />
                  </svg>
                  {submitting ? 'Sending...' : 'Send Message \u2192'}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="cp-map-sec">
          <div className="cp-container">
            <div className="cp-map-card">
              <iframe
                title="Sanmati Solution Location Map"
                src="https://maps.google.com/maps?q=Sun%20Trade%20Center%20Char%20Rasta%20Vapi%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* Immediate Support Banner */}
        <section className="cp-cta-wrap">
          <div className="cp-container">
            <div className="cp-cta-banner">
              <div className="cp-cta-left">
                <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
                  <path
                    d="M10 22v-2a11 11 0 0 1 22 0v2"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <rect x="7" y="20" width="6" height="10" rx="3" fill="#ffffff" />
                  <rect x="29" y="20" width="6" height="10" rx="3" fill="#ffffff" />
                  <path
                    d="M32 30c0 3.5-3.5 5-8 5"
                    stroke="#ff9124"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <h3>Need Immediate Support?</h3>
                  <p>Our team is available to help you anytime.</p>
                </div>
              </div>

              <a href="tel:+919023260875" className="cp-btn">
                Call Now &rarr;
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ContactPage;
