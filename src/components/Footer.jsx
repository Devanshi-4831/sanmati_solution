import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import './Footer.css';

const Footer = () => {
  const { content, services } = useSiteData();
  const contact = content?.contact || {};
  const footer = content?.footer || {};
  const phone = contact.phone || '+91 90232 60875';
  const email = contact.email || 'sanmatisolution@gmail.com';
  const address = contact.address
    ? `${contact.address}, ${contact.addressCountry || 'Gujarat, India'}`
    : 'A/321, Sun Trade Center, Near Gujarat Gas, Char Rasta, Vapi - 396195, Gujarat, India';
  return (
    <footer className="sn-footer">
      <svg
        className="sn-footer-accent"
        viewBox="0 0 140 115"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M40 115C78 86 112 52 140 14V44C116 74 88 98 62 115H40Z" fill="#f58200" />
        <path d="M74 115C102 92 124 68 140 46V115H74Z" fill="#0b3a78" />
      </svg>

      <div className="sn-footer-grid">
        <div className="sn-footer-brand">
          <Link to="/" aria-label="Sanmati Solution">
            <img
              src="/img/logo-BgRemove.jpeg"
              alt="Sanmati Solution"
              className="sn-footer-logo"
            />
          </Link>
          <p>{footer.tagline || 'Innovative IT Solutions for a smarter tomorrow.'}</p>

          <div className="sn-social-row">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="sn-social-link"
              aria-label="Facebook"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="sn-social-link"
              aria-label="LinkedIn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.94 5A2 2 0 1 1 2.94 5A2 2 0 0 1 6.94 5ZM7 8.48H3V21H7V8.48ZM13.32 8.48H9.34V21H13.28V14.43C13.28 10.77 18.05 10.43 18.05 14.43V21H22V13.07C22 6.9 14.94 7.13 13.28 10.16L13.32 8.48Z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="sn-social-link"
              aria-label="Instagram"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="sn-social-link"
              aria-label="YouTube"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="sn-footer-col">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="sn-footer-col">
          <h3>Our Services</h3>
          {services.length > 0 ? (
            services.map((svc) => (
              <Link key={svc._id || svc.slug} to={svc.link}>
                {svc.title}
              </Link>
            ))
          ) : (
            <>
              <Link to="/services/web-development">Web Development</Link>
              <Link to="/mobileappdevelopment">Mobile App Development</Link>
              <Link to="/services/e-commerce">E-Commerce Solutions</Link>
              <Link to="/services/cloud">Cloud Services</Link>
              <Link to="/services/it-support">IT Support &amp; Maintenance</Link>
              <Link to="/services/ui-ux">UI/UX Design</Link>
            </>
          )}
        </div>

        <div className="sn-footer-col">
          <h3>Contact Us</h3>
          <div className="sn-footer-contact-item">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 21C12 21 5 14.5 5 9.5C5 5.6 8.1 2.5 12 2.5C15.9 2.5 19 5.6 19 9.5C19 14.5 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            <span>{address}</span>
          </div>
          <div className="sn-footer-contact-item">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M22 16.92V19.92C22 20.99 21.12 21.86 20.05 21.92C10.97 22.37 2.63 14.03 3.08 4.95C3.14 3.88 4.01 3 5.08 3H8.08C8.96 3 9.71 3.63 9.86 4.5L10.48 8.02C10.6 8.71 10.26 9.4 9.65 9.75L7.85 10.78C9.04 13.15 10.85 14.96 13.22 16.15L14.25 14.35C14.6 13.74 15.29 13.4 15.98 13.52L19.5 14.14C20.37 14.29 21 15.04 21 15.92L22 16.92Z" />
            </svg>
            <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
          </div>
          <div className="sn-footer-contact-item">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7L12 13L21 7" />
            </svg>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
      </div>

      <div className="sn-footer-bottom">
        <span>{footer.copyrightText || '© 2026 Sanmati Solution. All Rights Reserved.'}</span>
        <span className="sn-footer-legal">
          <Link to="/contact">Privacy Policy</Link> | <Link to="/contact">Terms &amp; Conditions</Link>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
