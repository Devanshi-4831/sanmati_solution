import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useSiteData } from '../context/SiteDataContext';
import './AboutPage.css';

const PURPOSE_CARDS = [
  {
    prefix: 'Our',
    highlight: 'Mission',
    description:
      'To empower businesses with innovative technology solutions and create lasting value through excellence.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="17" cy="19" r="10.5" stroke="#ff7900" strokeWidth="2.4" />
        <circle cx="17" cy="19" r="6" stroke="#ff7900" strokeWidth="2.2" />
        <circle cx="17" cy="19" r="2.2" fill="#ff7900" />
        <path
          d="M17 19L29 7M29 7H23.5M29 7V12.5"
          stroke="#ff7900"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    prefix: 'Our',
    highlight: 'Vision',
    description:
      'To be a globally recognized IT solutions company, known for innovation, reliability and customer success.',
    icon: (
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <path
          d="M4 19C7.5 12.2 13 9 19 9C25 9 30.5 12.2 34 19C30.5 25.8 25 29 19 29C13 29 7.5 25.8 4 19Z"
          fill="#09264f"
        />
        <circle cx="19" cy="19" r="5" fill="#ffffff" />
        <circle cx="19" cy="19" r="2.4" fill="#09264f" />
      </svg>
    ),
  },
  {
    prefix: 'Our',
    highlight: 'Values',
    description: 'Innovation, Integrity, Collaboration and Customer First Approach.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M11 8H25L30 14.5L18 29L6 14.5L11 8Z"
          stroke="#09264f"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M6 14.5H30M13 14.5L18 29L23 14.5M14.5 8L13 14.5M21.5 8L23 14.5"
          stroke="#09264f"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discuss',
    subtitle: 'Share your ideas and requirements',
    icon: (
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6.5A2.5 2.5 0 0 1 6.5 4h7A2.5 2.5 0 0 1 16 6.5v4A2.5 2.5 0 0 1 13.5 13H9l-3.5 3v-3H6.5A2.5 2.5 0 0 1 4 10.5v-4z"
          fill="#09264f"
        />
        <circle cx="7.5" cy="8.5" r="0.9" fill="#ffffff" />
        <circle cx="10" cy="8.5" r="0.9" fill="#ffffff" />
        <circle cx="12.5" cy="8.5" r="0.9" fill="#ffffff" />
        <path
          d="M17.5 8.5H18A2.5 2.5 0 0 1 20.5 11v3A2.5 2.5 0 0 1 18 16.5h-1v2.3l-2.8-2.3h-2.7"
          stroke="#09264f"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Plan',
    subtitle: 'Design the best solution for you',
    icon: (
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3v1.5M5.6 5.6l1.1 1.1M18.4 5.6l-1.1 1.1M3 12h1.5M19.5 12H21"
          stroke="#09264f"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M8.5 13.8a4.5 4.5 0 1 1 7 0c-.8.9-1.2 1.7-1.3 2.7H9.8c-.1-1-.5-1.8-1.3-2.7z"
          stroke="#09264f"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M10 19h4M10.8 21h2.4"
          stroke="#09264f"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Develop',
    subtitle: 'Build with latest technologies',
    icon: (
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8.5 8.5L4.5 12l4 3.5M15.5 8.5l4 3.5-4 3.5M13.2 7l-2.4 10"
          stroke="#09264f"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Deliver',
    subtitle: 'Launch and grow together',
    icon: (
      <svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14.5 4.5c3.5 0 5 1.5 5 5 0 4.5-4.5 8-8 9l-4.5-4.5c1-3.5 4.5-9.5 7.5-9.5z"
          fill="#09264f"
        />
        <circle cx="14.5" cy="9.5" r="1.6" fill="#ffffff" />
        <path
          d="M6.5 16.5L4 20l3.5-2.5"
          stroke="#09264f"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const TECH_STACK = [
  {
    name: 'React',
    icon: (
      <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="2.8" fill="#00d1f7" />
        <ellipse cx="18" cy="18" rx="14" ry="5.5" stroke="#00d1f7" strokeWidth="1.7" />
        <ellipse
          cx="18"
          cy="18"
          rx="14"
          ry="5.5"
          transform="rotate(60 18 18)"
          stroke="#00d1f7"
          strokeWidth="1.7"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="14"
          ry="5.5"
          transform="rotate(120 18 18)"
          stroke="#00d1f7"
          strokeWidth="1.7"
        />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M18 4l11.5 6.6v13.2L18 30.4 6.5 23.8V10.6L18 4z"
          fill="#62a846"
          fillOpacity="0.14"
          stroke="#539e43"
          strokeWidth="2.1"
        />
        <text x="18" y="22" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#43853d">
          JS
        </text>
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    icon: (
      <svg width="52" height="52" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="28" height="28" rx="4" fill="#f7df1e" />
        <text x="20" y="27" textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#1b1b1b">
          JS
        </text>
      </svg>
    ),
  },
  {
    name: 'HTML5',
    icon: (
      <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <text x="18" y="8" textAnchor="middle" fontSize="5.5" fontWeight="800" fill="#1b1b1b">
          HTML
        </text>
        <path d="M7 9.5h22l-2 20L18 32.5 9 29.5 7 9.5z" fill="#e44d26" />
        <path d="M18 11.2v19.5l7.2-2.4 1.6-17.1H18z" fill="#f16529" />
        <path
          d="M11.5 14h13l-.4 3h-9.2l.3 2.8h8.7l-.7 7.2-5.2 1.7-5-1.7-.3-3.5h3l.2 1.6 2.1.7 2.1-.7.3-2.8H12.2L11.5 14z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    name: 'CSS3',
    icon: (
      <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <text x="18" y="8" textAnchor="middle" fontSize="5.5" fontWeight="800" fill="#1b1b1b">
          CSS
        </text>
        <path d="M7 9.5h22l-2 20L18 32.5 9 29.5 7 9.5z" fill="#264de4" />
        <path d="M18 11.2v19.5l7.2-2.4 1.6-17.1H18z" fill="#2965f1" />
        <path
          d="M11.5 14h13l-.4 3h-5l-.2 2.8h4.8l-.7 7.2-5 1.7-5-1.7-.3-3.5h3l.2 1.6 2.1.7 2.1-.7.3-2.8H12.2l-.3-2.8h8l.3-2.6H11.8L11.5 14z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    icon: (
      <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M18 4c3.6 4.8 6.5 9.2 6.5 14.5 0 4.6-2.4 8-6.5 11.2-4.1-3.2-6.5-6.6-6.5-11.2C11.5 13.2 14.4 8.8 18 4z"
          fill="#499d4a"
        />
        <path d="M18 9v23" stroke="#d9ebd9" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'MySQL',
    icon: (
      <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M8 24c2.4-6.2 7.2-11.5 13.8-12 2.6-.2 4.8.6 6.7 2-1.5-3.2-4.6-5-8.2-5C13.5 9 8.6 14 8 24z"
          fill="#00618a"
        />
        <path d="M21.5 17c2.8 0 5.4 1.4 7.8 3.5-2.4.8-5 .4-7.8-3.5z" fill="#e48e00" />
        <path d="M14 25c2.2-1 4.8-.8 7.5.5" stroke="#00618a" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'PHP',
    icon: (
      <svg width="58" height="58" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <ellipse cx="18" cy="18" rx="15" ry="9.2" fill="#777bb3" />
        <text
          x="18"
          y="21.5"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fill="#1f2344"
          fontStyle="italic"
        >
          php
        </text>
      </svg>
    ),
  },
  {
    name: 'Git',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect
          x="6.5"
          y="6.5"
          width="23"
          height="23"
          rx="3.5"
          transform="rotate(45 18 18)"
          fill="#f05033"
        />
        <circle cx="15" cy="14" r="2.2" fill="#ffffff" />
        <circle cx="15" cy="23" r="2.2" fill="#ffffff" />
        <circle cx="22" cy="18.5" r="2.2" fill="#ffffff" />
        <path d="M15 14v9M15 14l7 4.5" stroke="#ffffff" strokeWidth="2.1" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          fill="#1b1f23"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18 4.5C10.5 4.5 4.5 10.5 4.5 18c0 6 3.9 11 9.2 12.8.7.1.9-.3.9-.7v-2.4c-3.7.8-4.5-1.6-4.5-1.6-.6-1.5-1.5-2-1.5-2-1.2-.8.1-.8.1-.8 1.3.1 2 1.4 2 1.4 1.2 2 3.1 1.4 3.9 1.1.1-.8.5-1.4.8-1.7-3-.3-6.1-1.5-6.1-6.6 0-1.5.5-2.7 1.4-3.6-.1-.3-.6-1.7.1-3.6 0 0 1.1-.4 3.7 1.4 1.1-.3 2.2-.5 3.4-.5s2.3.2 3.4.5c2.6-1.8 3.7-1.4 3.7-1.4.7 1.9.3 3.3.1 3.6.9.9 1.4 2.1 1.4 3.6 0 5.1-3.1 6.3-6.1 6.6.5.4.9 1.2.9 2.5v3.7c0 .4.2.8.9.7 5.3-1.8 9.2-6.8 9.2-12.8C31.5 10.5 25.5 4.5 18 4.5z"
        />
      </svg>
    ),
  },
];

const AboutPage = () => {
  const { content } = useSiteData();
  const aboutPage = content?.aboutPage || {};
  const stats = content?.about?.stats || [];
  const purposeOverrides = {
    Mission: aboutPage.mission,
    Vision: aboutPage.vision,
    Values: aboutPage.values,
  };

  return (
    <div className="ap-root">
      <Navbar />

      {/* Hero */}
      <section
        className="ap-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 28, 62, 0.88) 0%, rgba(7, 34, 72, 0.56) 50%, rgba(10, 42, 86, 0.16) 100%), url('/img/bg.png')`,
        }}
      >
        <svg
          className="ap-hero-decor"
          viewBox="0 0 1440 232"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,78 96,232 0,232" fill="#06224a" opacity="0.95" />
          <polygon points="0,126 78,232 0,232" fill="#ff7900" />
          <line x1="0" y1="62" x2="54" y2="146" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="3 4" />
          <line x1="0" y1="36" x2="66" y2="138" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="2 5" />
        </svg>

        <div className="ap-container ap-hero-content">
          <div className="ap-crumb">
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
            <span className="ap-crumb-current">About Us</span>
          </div>

          <h1>
            About <span>Us</span>
          </h1>
          <p>{aboutPage.heroSubtitle || 'Innovating Today. Building a Better Tomorrow.'}</p>
          <div className="ap-hero-rule" />
        </div>
      </section>

      {/* Main Content with Flowing SVG Background Waves */}
      <main className="ap-main-bg">
        <svg
          className="ap-bg-svg-top"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="apTopWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e7f0fc" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#f3f8ff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,210 C1180,290 920,160 620,250 C340,335 160,290 0,340 Z"
            fill="url(#apTopWave)"
          />
          <path
            d="M0,250 C260,330 560,210 880,280 C1140,335 1300,260 1440,220 L1440,320 C1240,360 980,310 680,350 C380,390 160,340 0,375 Z"
            fill="#f4f8ff"
            opacity="0.7"
          />
        </svg>

        <svg
          className="ap-bg-svg-bottom"
          viewBox="0 0 1440 560"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="apRightWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f2f7fd" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#e7f0fc" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="apRightWaveOuter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7faff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#edf4fc" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="apPeachBlob" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbe3cb" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#fff2e4" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="apTechBand" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#eef4fc" />
              <stop offset="100%" stopColor="#f5f9ff" />
            </linearGradient>
          </defs>

          {/* Two-tone soft right-side flowing waves behind Deliver (04) */}
          <path
            d="M1440,8 C1280,45 1195,130 1205,225 C1215,310 1135,365 1020,382 L1440,420 Z"
            fill="url(#apRightWaveOuter)"
          />
          <path
            d="M1440,36 C1310,68 1235,138 1245,222 C1255,305 1170,355 1060,372 L1440,420 Z"
            fill="url(#apRightWave)"
          />

          {/* Soft peach organic oval on the right edge */}
          <ellipse cx="1410" cy="245" rx="74" ry="86" fill="url(#apPeachBlob)" />

          {/* Two-tone flowing soft blue wave bands behind Our Technology Stack */}
          <path
            d="M0,335 C220,295 430,395 720,395 C1010,395 1220,295 1440,335 L1440,560 L0,560 Z"
            fill="#f4f8ff"
          />
          <path
            d="M0,358 C220,318 430,418 720,418 C1010,418 1220,318 1440,358 L1440,560 L0,560 Z"
            fill="url(#apTechBand)"
          />
        </svg>

        {/* Our Story */}
        <section className="ap-story">
          <div className="ap-container ap-story-grid">
            <div>
              <span className="ap-pill">
                <i />
                Our Story
              </span>
              <h2>
                Who We <span>Are?</span>
              </h2>
              <p>
                {aboutPage.storyParagraph1 ||
                  'Sanmati Solution is a forward-thinking IT company dedicated to delivering innovative and reliable technology solutions. We help businesses grow, streamline operations, and achieve their digital goals with modern web, mobile and software solutions.'}
              </p>
              <p>
                {aboutPage.storyParagraph2 ||
                  'With a passion for technology and a commitment to excellence, we turn ideas into powerful digital experiences.'}
              </p>
              <Link to="/services" className="ap-btn">
                Know More
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>

            <div className="ap-photo-wrap">
              <div className="ap-photo-card">
                <img
                  src={aboutPage.storyImageUrl || '/img/images.png'}
                  alt="Sanmati Solution team collaborating in office"
                />
              </div>
              <div className="ap-trust-tag">
                <span className="ap-trust-icon">
                  <svg width="27" height="27" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="8.5" r="2.6" fill="#09264f" />
                    <path d="M7.5 18c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" fill="#09264f" />
                    <circle cx="6.2" cy="10" r="2" fill="#174b82" />
                    <path d="M3 17.5c0-1.8 1.3-3 3.2-3" stroke="#174b82" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="17.8" cy="10" r="2" fill="#174b82" />
                    <path d="M21 17.5c0-1.8-1.3-3-3.2-3" stroke="#174b82" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  Your Trusted
                  <span>IT Partner</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="ap-stats" aria-label="Company highlights">
          <div className="ap-container">
            <div className="ap-stats-box">
              <div className="ap-stat">
                <svg width="52" height="52" viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
                  <circle cx="18" cy="12" r="4.2" fill="#0d3163" />
                  <path d="M11 26c0-4 3.1-6.5 7-6.5s7 2.5 7 6.5" fill="#0d3163" />
                  <circle cx="9.5" cy="14" r="3" fill="#275694" />
                  <path d="M4.5 25c0-3 2-4.8 4.8-4.8" stroke="#275694" strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="26.5" cy="14" r="3" fill="#275694" />
                  <path d="M31.5 25c0-3-2-4.8-4.8-4.8" stroke="#275694" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
                <div>
                  <strong>{stats[0]?.value || '100+'}</strong>
                  <span>{stats[0]?.label || 'Happy Clients'}</span>
                </div>
              </div>

              <div className="ap-stat">
                <svg width="52" height="52" viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
                  <path
                    d="M21.5 6.5c4.5 0 6.8 2.2 6.8 6.8 0 5.6-5.6 10.2-10.2 11.4l-6.8-6.8c1.2-4.6 5.8-11.4 10.2-11.4z"
                    fill="#0d3163"
                  />
                  <circle cx="21.5" cy="13.5" r="2.2" fill="#ffffff" />
                  <path d="M10.5 22.5L7 29l6.5-3.5" stroke="#0d3163" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <strong>{stats[1]?.value || '500+'}</strong>
                  <span>{stats[1]?.label || 'Projects Completed'}</span>
                </div>
              </div>

              <div className="ap-stat">
                <svg width="52" height="52" viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
                  <path d="M11 8h14v7a7 7 0 0 1-14 0V8z" fill="#0d3163" />
                  <path
                    d="M11 10H7.5a2.5 2.5 0 0 0 0 5H11M25 10h3.5a2.5 2.5 0 0 1 0 5H25"
                    stroke="#0d3163"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path d="M18 22v5M13 28h10" stroke="#0d3163" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
                <div>
                  <strong>{stats[2]?.value || '4+'}</strong>
                  <span>{stats[2]?.label || 'Years of Experience'}</span>
                </div>
              </div>

              <div className="ap-stat">
                <svg width="52" height="52" viewBox="0 0 36 36" fill="none" style={{ flexShrink: 0 }} aria-hidden="true">
                  <circle cx="18" cy="18" r="11" fill="#0d3163" />
                  <path
                    d="M12 12c2 1 3 3 2 5s-3 3-2 6M22 10c-1 2 0 4 2 5s3 2 1 5-4 3-3 6"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <div>
                  <strong>{stats[3]?.value || 'Worldwide'}</strong>
                  <span>{stats[3]?.label || 'Projects'}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="ap-purpose">
          <div className="ap-container ap-cards-3">
            {PURPOSE_CARDS.map((card) => (
              <article className="ap-p-card" key={card.highlight}>
                <svg
                  className="ap-p-card-wave"
                  viewBox="0 0 360 220"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0,65 C45,85 55,135 20,175 L0,195 Z"
                    fill="#fff1e2"
                  />
                  <path
                    d="M270,0 C310,35 335,20 360,45 L360,0 Z"
                    fill="#f2f7fd"
                  />
                </svg>
                <div className="ap-p-ico">{card.icon}</div>
                <h3>
                  {card.prefix} <span>{card.highlight}</span>
                </h3>
                <p>{purposeOverrides[card.highlight] || card.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Our Process */}
        <section className="ap-process">
          <div className="ap-container ap-process-grid">
            <div className="ap-process-intro">
              <span className="ap-pill">
                <i />
                Our Process
              </span>
              <h2>
                How We <span>Work?</span>
              </h2>
              <p>A simple and effective process to turn your ideas into reality.</p>
              <Link to="/contact" className="ap-btn">
                Let&apos;s Discuss
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>

            <div className="ap-steps">
              {PROCESS_STEPS.map((step) => (
                <div className="ap-step" key={step.num}>
                  <div className="ap-step-circle-wrap">
                    <div className="ap-step-circle">{step.icon}</div>
                    <span className="ap-step-num">{step.num}</span>
                  </div>
                  <h4>{step.title}</h4>
                  <small>{step.subtitle}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="ap-tech">
          <div className="ap-container">
            <span className="ap-pill">
              <i />
              Technologies
            </span>
            <h2>
              Our <span>Technology Stack</span>
            </h2>
            <p className="ap-tech-sub">
              We work with modern and scalable technologies to build future-ready solutions.
            </p>

            <div className="ap-tech-grid">
              {TECH_STACK.map((tech) => (
                <div className="ap-tech-item" key={tech.name} title={tech.name} aria-label={tech.name}>
                  {tech.icon}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutPage;
