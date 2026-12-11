import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useSiteData } from '../context/SiteDataContext';
import './ServicesPage.css';

const OFFER_SERVICES = [
  {
    title: 'Web Development',
    description: 'Modern, responsive and scalable web applications.',
    to: '/services/web-development',
    iconSrc: '/img/services/2.png',
  },
  {
    title: 'Mobile App Development',
    description: 'Powerful mobile apps for Android & iOS.',
    to: '/services/mobile-app-development',
    iconSrc: '/img/services/1.png',
  },
  {
    title: 'E-commerce Solutions',
    description: 'Build your online store with smart solutions.',
    to: '/services/e-commerce-solutions',
    iconSrc: '/img/services/3.png',
  },
  {
    title: 'Cloud Services',
    description: 'Leverage cloud technology for better performance.',
    to: '/services/cloud-services',
    iconSrc: '/img/services/4.png',
  },
  {
    title: 'IT Support & Maintenance',
    description: 'Ensure your systems run smoothly always.',
    to: '/services/it-support',
    iconSrc: '/img/services/5.png',
  },
  {
    title: 'UI/UX Design',
    description: 'Design visually appealing and user-friendly interfaces.',
    to: '/services/ui-ux-design',
    iconSrc: '/img/services/6.png',
  },
];

const WHY_POINTS = [
  'Experienced & Skilled Team',
  'On-Time Delivery',
  'Client-Centric Approach',
  'Cost-Effective Solutions',
];

const ServicesPage = () => {
  const { content, services } = useSiteData();
  const [showAllServices, setShowAllServices] = useState(false);
  const servicesPage = content?.servicesPage || {};
  const displayServices =
    services.length > 0
      ? services.map((svc) => ({
          title: svc.title,
          description: svc.description,
          to: svc.link,
          iconSrc: svc.iconSrc || '/img/services/1.png',
        }))
      : OFFER_SERVICES;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="sp-root">
      <Navbar />

      {/* Hero */}
      <section
        className="sp-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 28, 62, 0.88) 0%, rgba(7, 34, 72, 0.56) 50%, rgba(10, 42, 86, 0.16) 100%), url('/img/bg.png')`,
        }}
      >
        <svg
          className="sp-hero-decor"
          viewBox="0 0 1440 224"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,72 96,224 0,224" fill="#06224a" opacity="0.95" />
          <polygon points="0,120 76,224 0,224" fill="#ff7900" />
        </svg>

        <div className="sp-container sp-hero-content">
          <div className="sp-crumb">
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
            <span>Services</span>
          </div>

          <h1>
            Our <span>Services</span>
          </h1>
          <p>{servicesPage.heroSubtitle || 'Innovative IT Solutions for Your Business Growth'}</p>
          <div className="sp-hero-rule" />
        </div>
      </section>

      {/* Main Content */}
      <main className="sp-main-bg">
        <svg
          className="sp-bg-svg"
          viewBox="0 0 1440 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="spCircleLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#eff6ff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#dfeeff" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="spCircleMid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e5f0ff" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#d4e7ff" stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id="spBottomPeachLeft" cx="6%" cy="92%" r="22%">
              <stop offset="0%" stopColor="#ffd7b0" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="spBottomPeachRight" cx="94%" cy="90%" r="22%">
              <stop offset="0%" stopColor="#ffd7b0" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Top-right overlapping small rounded circles (What We Offer?) */}
          <circle cx="1290" cy="135" r="135" fill="url(#spCircleLight)" />
          <circle cx="1390" cy="215" r="108" fill="url(#spCircleMid)" />

          {/* Mid-left subtle small rounded circles */}
          <circle cx="55" cy="430" r="115" fill="url(#spCircleLight)" opacity="0.6" />
          <circle cx="15" cy="520" r="78" fill="url(#spCircleMid)" opacity="0.45" />

          {/* Why Choose Us small rounded circles behind laptop illustration */}
          <circle cx="1010" cy="675" r="118" fill="url(#spCircleLight)" opacity="0.68" />
          <circle cx="1155" cy="725" r="136" fill="url(#spCircleMid)" opacity="0.58" />

          <rect width="1440" height="1000" fill="url(#spBottomPeachLeft)" />
          <rect width="1440" height="1000" fill="url(#spBottomPeachRight)" />
          <path
            d="M0,780 C340,720 680,830 1040,765 C1240,730 1360,700 1440,685 L1440,1000 L0,1000 Z"
            fill="#e9f2fe"
            opacity="0.7"
          />
        </svg>

        {/* What We Offer */}
        <section className="sp-offer">
          <div className="sp-container">
            <span className="sp-pill">
              <i />
              Our Services
            </span>
            <h2 className="sp-heading">
              What We <span>Offer?</span>
            </h2>
            <p className="sp-offer-sub">
              {servicesPage.offerSubtitle ||
                'We provide end-to-end IT solutions to help you build, grow and scale your business in the digital world.'}
            </p>

            <div className="sp-grid">
              {(showAllServices ? displayServices : displayServices.slice(0, 6)).map((svc) => (
                <Link to={svc.to} className="sp-card" key={svc.title}>
                  <div className="sp-card-ico">
                    <img src={svc.iconSrc} alt={svc.title} />
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                  <span className="sp-card-link">
                    Learn More &rarr;
                  </span>
                </Link>
              ))}
            </div>

            {displayServices.length > 6 && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
                <button
                  type="button"
                  className="sp-btn"
                  onClick={() => setShowAllServices((v) => !v)}
                >
                  {showAllServices ? 'Show Less' : 'View More'} &rarr;
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="sp-why">
          <div className="sp-container sp-why-grid">
            <div>
              <span className="sp-pill">
                <i />
                Why Choose Us
              </span>
              <h2 className="sp-heading">
                Why Choose
                <br />
                Sanmati <span>Solution?</span>
              </h2>
              <p className="sp-why-desc">
                {servicesPage.whySubtitle ||
                  'We are committed to delivering high-quality solutions with innovation, transparency and long-term support.'}
              </p>

              <ul className="sp-checks">
                {(servicesPage.whyPoints?.length ? servicesPage.whyPoints : WHY_POINTS).map((point) => (
                  <li key={point}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" fill="#ff7900" />
                      <path
                        d="M7 12.5l3.3 3.3L17 9"
                        stroke="#ffffff"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="sp-btn">
                Get Started &rarr;
              </Link>
            </div>

            <div className="sp-why-art">
              <img src="/img/about us (2).png" alt="Sanmati Solution modern technology stack" />
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="sp-cta-wrap">
          <div className="sp-container">
            <div className="sp-cta-banner">
              <div className="sp-cta-left">
                <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
                  <path
                    d="M36 6L6 19l11 5.5L36 6z"
                    fill="#ffffff"
                    opacity="0.95"
                  />
                  <path
                    d="M17 24.5L22.5 35.5L36 6L17 24.5z"
                    fill="#ff9124"
                  />
                </svg>
                <div>
                  <h3>{servicesPage.ctaTitle || 'Ready to Start Your Project?'}</h3>
                  <p>
                    {servicesPage.ctaDesc ||
                      "Let's turn your ideas into reality with our expert team."}
                  </p>
                </div>
              </div>

              <Link to="/contact" className="sp-btn">
                {servicesPage.ctaButtonText || 'Contact Us'} &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
