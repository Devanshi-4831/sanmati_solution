import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { useSiteData } from '../context/SiteDataContext';
import './HomePage.css';

/* Reusable inline SVG icon set matching reference design */
const ArrowRight = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M3.5 9H14.5M14.5 9L10 4.5M14.5 9L10 13.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PaperPlaneIcon = ({ size = 16, color = '#f58200' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M21.5 3.5L2.5 10.8L9.6 14.2L13 21.3L21.5 3.5Z" fill={color} />
    <path d="M9.6 14.2L21.5 3.5" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const PlayCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#073b80" />
    <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="#ffffff" />
  </svg>
);

const CheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.2 8.2L6.5 11.5L12.8 4.8" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DotGrid = ({ rows = 4, cols = 4 }) => (
  <svg width={cols * 14} height={rows * 14} viewBox={`0 0 ${cols * 14} ${rows * 14}`} fill="none" aria-hidden="true">
    {Array.from({ length: rows }).map((_, r) =>
      Array.from({ length: cols }).map((__, c) => (
        <circle key={`${r}-${c}`} cx={c * 14 + 4} cy={r * 14 + 4} r="2.2" fill="#d3e0f2" />
      ))
    )}
  </svg>
);

/* 4 Hero Tech Icons */
const CodeBracketsSvg = () => (
  <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M12.5 11.5L5.5 18L12.5 24.5" stroke="#082653" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M23.5 11.5L30.5 18L23.5 24.5" stroke="#082653" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20.5 8.5L15.5 27.5" stroke="#082653" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const ReactLogoSvg = () => (
  <svg className="hp-react-spin" width="38" height="38" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="2.8" fill="#189bd8" />
    <ellipse cx="18" cy="18" rx="13.5" ry="5.2" stroke="#189bd8" strokeWidth="1.8" />
    <ellipse cx="18" cy="18" rx="13.5" ry="5.2" stroke="#189bd8" strokeWidth="1.8" transform="rotate(60 18 18)" />
    <ellipse cx="18" cy="18" rx="13.5" ry="5.2" stroke="#189bd8" strokeWidth="1.8" transform="rotate(120 18 18)" />
  </svg>
);

const JsHexagonSvg = () => (
  <svg width="34" height="36" viewBox="0 0 36 38" fill="none" aria-hidden="true">
    <path d="M18 3L31 10.5V27.5L18 35L5 27.5V10.5L18 3Z" stroke="#2d8a3e" strokeWidth="2.4" fill="#eef9f0" strokeLinejoin="round" />
    <text x="18" y="23.5" textAnchor="middle" fill="#2d8a3e" fontSize="12.5" fontWeight="800" fontFamily="Arial, sans-serif">JS</text>
  </svg>
);

const LeafSvg = () => (
  <svg width="34" height="36" viewBox="0 0 36 38" fill="none" aria-hidden="true">
    <path d="M18 4C18 4 10 12.2 10 20.6C10 26.2 13.6 30.2 18 31.8C22.4 30.2 26 26.2 26 20.6C26 12.2 18 4 18 4Z" fill="#3a9b46" />
    <path d="M18 10V34" stroke="#e8f7ea" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/* 6 Service Icons */
const WebServiceSvg = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="4" y="6" width="24" height="19" rx="3" stroke="#f58200" strokeWidth="2.2" />
    <path d="M4 11.5H28" stroke="#f58200" strokeWidth="2" />
    <circle cx="8" cy="8.8" r="1" fill="#f58200" />
    <circle cx="11.2" cy="8.8" r="1" fill="#f58200" />
    <path d="M12.5 16L9.5 18.5L12.5 21" stroke="#f58200" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M19.5 16L22.5 18.5L19.5 21" stroke="#f58200" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17 15L15 22" stroke="#f58200" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const MobileServiceSvg = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="9" y="4" width="14" height="24" rx="2.8" stroke="#0c72d8" strokeWidth="2.2" />
    <path d="M14 7.2H18" stroke="#0c72d8" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="16" cy="24.2" r="1.2" fill="#0c72d8" />
    <rect x="11.5" y="10" width="9" height="11" rx="1" fill="#d3e6ff" />
  </svg>
);

const EcommerceServiceSvg = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M4.5 7H8.2L10.8 19.5H24.2L26.8 10.5H9.2" stroke="#6f4be8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="24" r="2" fill="#6f4be8" />
    <circle cx="22.8" cy="24" r="2" fill="#6f4be8" />
  </svg>
);

const CloudServiceSvg = () => (
  <svg width="38" height="38" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path
      d="M9.5 23.5H22.5C25.5 23.5 27.5 21.4 27.5 18.7C27.5 16.2 25.7 14.2 23.2 13.9C22.4 10.4 19.3 8 15.6 8C11.5 8 8.2 11.2 8 15.2C5.9 15.7 4.5 17.5 4.5 19.6C4.5 21.9 6.6 23.5 9.5 23.5Z"
      stroke="#0c72d8"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

const SupportServiceSvg = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path
      d="M16 5.5L18.2 7.5L21.1 7.1L22.1 9.9L24.8 10.9L24.4 13.8L26.4 16L24.4 18.2L24.8 21.1L22.1 22.1L21.1 24.9L18.2 24.5L16 26.5L13.8 24.5L10.9 24.9L9.9 22.1L7.2 21.1L7.6 18.2L5.6 16L7.6 13.8L7.2 10.9L9.9 9.9L10.9 7.1L13.8 7.5L16 5.5Z"
      fill="#0c72d8"
    />
    <circle cx="16" cy="16" r="4.2" fill="#e3efff" />
  </svg>
);

const UiUxServiceSvg = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="4.5" y="6" width="23" height="15.5" rx="2.5" stroke="#0c72d8" strokeWidth="2.2" />
    <path d="M12 25.5H20M16 21.5V25.5" stroke="#0c72d8" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M9.5 16L13.5 12L16.5 14.8L22 10" stroke="#0c72d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="22" cy="10" r="1.4" fill="#0c72d8" />
  </svg>
);

/* 4 Crisp UI Mockup Previews for Projects */
const MernBlogThumb = () => (
  <svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="deskBg1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#d9e5f3" />
        <stop offset="100%" stopColor="#f3e6d6" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#deskBg1)" />
    <rect x="0" y="132" width="320" height="48" fill="#d4b896" opacity="0.55" />
    {/* Laptop frame */}
    <rect x="46" y="20" width="228" height="126" rx="8" fill="#1b2432" />
    <rect x="54" y="27" width="212" height="110" rx="3" fill="#f8fafd" />
    {/* Browser header */}
    <rect x="54" y="27" width="212" height="16" fill="#ffffff" />
    <circle cx="62" cy="35" r="2" fill="#f87171" />
    <circle cx="68" cy="35" r="2" fill="#fbbf24" />
    <circle cx="74" cy="35" r="2" fill="#34d399" />
    <rect x="88" y="31" width="90" height="8" rx="4" fill="#edf2f7" />
    {/* Sidebar + Cards */}
    <rect x="54" y="43" width="40" height="94" fill="#0f2d56" />
    <rect x="60" y="51" width="28" height="5" rx="2" fill="#3b82f6" />
    <rect x="60" y="61" width="24" height="4" rx="2" fill="#64748b" />
    <rect x="60" y="69" width="26" height="4" rx="2" fill="#64748b" />
    <rect x="102" y="50" width="100" height="36" rx="4" fill="#ffffff" stroke="#e2e8f0" />
    <rect x="108" y="56" width="54" height="5" rx="2" fill="#0f2d56" />
    <rect x="108" y="65" width="84" height="4" rx="2" fill="#94a3b8" />
    <rect x="108" y="73" width="66" height="4" rx="2" fill="#94a3b8" />
    <rect x="208" y="50" width="50" height="36" rx="4" fill="#eff6ff" />
    <rect x="102" y="92" width="74" height="38" rx="4" fill="#ffffff" stroke="#e2e8f0" />
    <rect x="182" y="92" width="76" height="38" rx="4" fill="#ffffff" stroke="#e2e8f0" />
    {/* Laptop base */}
    <path d="M26 146H294L282 156H38L26 146Z" fill="#cbd5e1" />
    <rect x="136" y="146" width="48" height="4" rx="2" fill="#94a3b8" />
  </svg>
);

const EcommerceAppThumb = () => (
  <svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="ecomBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#edf2f7" />
        <stop offset="100%" stopColor="#e2d9cd" />
      </linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#ecomBg)" />
    <rect x="0" y="140" width="320" height="40" fill="#c7ad8d" opacity="0.55" />
    {/* Left plant */}
    <rect x="24" y="114" width="32" height="30" rx="4" fill="#334155" />
    <path d="M40 114C34 98 22 92 18 82C28 84 36 96 40 114Z" fill="#2f855a" />
    <path d="M40 114C46 96 58 90 62 78C52 82 44 94 40 114Z" fill="#38a169" />
    {/* Phone 1 */}
    <rect x="86" y="18" width="70" height="134" rx="12" fill="#0f172a" />
    <rect x="91" y="24" width="60" height="122" rx="8" fill="#ffffff" />
    <rect x="95" y="30" width="52" height="14" rx="3" fill="#f1f5f9" />
    <rect x="95" y="48" width="24" height="32" rx="4" fill="#dbeafe" />
    <rect x="123" y="48" width="24" height="32" rx="4" fill="#ffedd5" />
    <rect x="95" y="84" width="24" height="32" rx="4" fill="#fce7f3" />
    <rect x="123" y="84" width="24" height="32" rx="4" fill="#dcfce7" />
    <rect x="95" y="122" width="52" height="16" rx="4" fill="#0f2d56" />
    {/* Phone 2 */}
    <rect x="164" y="14" width="70" height="138" rx="12" fill="#0f172a" />
    <rect x="169" y="20" width="60" height="126" rx="8" fill="#ffffff" />
    <rect x="174" y="26" width="50" height="52" rx="5" fill="#eff6ff" />
    <rect x="184" y="34" width="30" height="36" rx="4" fill="#3b82f6" />
    <rect x="174" y="84" width="38" height="6" rx="2" fill="#0f2d56" />
    <rect x="174" y="94" width="24" height="5" rx="2" fill="#f58200" />
    <rect x="174" y="106" width="50" height="14" rx="4" fill="#f58200" />
    <rect x="174" y="125" width="50" height="14" rx="4" fill="#f1f5f9" />
    {/* Right plant */}
    <rect x="262" y="116" width="30" height="28" rx="4" fill="#f8fafc" />
    <path d="M277 116C272 98 264 90 262 80C272 86 276 98 277 116Z" fill="#2f855a" />
    <path d="M277 116C282 98 290 90 292 80C282 86 278 98 277 116Z" fill="#48bb78" />
  </svg>
);

const EcommerceStoreThumb = () => (
  <svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="180" fill="#eef4fc" />
    {/* Monitor frame */}
    <rect x="18" y="10" width="284" height="150" rx="10" fill="#1e293b" />
    <rect x="24" y="16" width="272" height="136" rx="4" fill="#ffffff" />
    {/* Store header */}
    <rect x="24" y="16" width="272" height="22" fill="#f8fafc" />
    <rect x="34" y="23" width="44" height="7" rx="3" fill="#0f2d56" />
    <rect x="112" y="23" width="96" height="7" rx="3" fill="#e2e8f0" />
    <circle cx="278" cy="27" r="4" fill="#f58200" />
    {/* Banner */}
    <rect x="34" y="44" width="252" height="20" rx="4" fill="#fff3e0" />
    <rect x="108" y="51" width="104" height="6" rx="3" fill="#f58200" />
    {/* 4 Product cards */}
    <rect x="34" y="72" width="56" height="72" rx="5" fill="#f8fafc" stroke="#e2e8f0" />
    <path d="M50 86L56 82H68L74 86L78 94L73 98L71 95V120H53V95L51 98L46 94L50 86Z" fill="#d97706" />
    <rect x="42" y="126" width="40" height="5" rx="2" fill="#0f2d56" />
    <rect x="42" y="134" width="24" height="4" rx="2" fill="#f58200" />

    <rect x="98" y="72" width="56" height="72" rx="5" fill="#f8fafc" stroke="#e2e8f0" />
    <path d="M114 86L120 82H132L138 86L142 94L137 98L135 95V120H117V95L115 98L110 94L114 86Z" fill="#dc2626" />
    <rect x="106" y="126" width="40" height="5" rx="2" fill="#0f2d56" />
    <rect x="106" y="134" width="24" height="4" rx="2" fill="#f58200" />

    <rect x="162" y="72" width="56" height="72" rx="5" fill="#f8fafc" stroke="#e2e8f0" />
    <path d="M178 86L184 82H196L202 86L206 94L201 98L199 95V120H181V95L179 98L174 94L178 86Z" fill="#2563eb" />
    <rect x="170" y="126" width="40" height="5" rx="2" fill="#0f2d56" />
    <rect x="170" y="134" width="24" height="4" rx="2" fill="#f58200" />

    <rect x="226" y="72" width="60" height="72" rx="5" fill="#f8fafc" stroke="#e2e8f0" />
    <path d="M244 86L250 82H262L268 86L272 94L267 98L265 95V120H247V95L245 98L240 94L244 86Z" fill="#0f766e" />
    <rect x="234" y="126" width="42" height="5" rx="2" fill="#0f2d56" />
    <rect x="234" y="134" width="24" height="4" rx="2" fill="#f58200" />
  </svg>
);

const WebAppBadgeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0c72d8" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12H21.5M12 2.5C14.8 5.4 16 8.6 16 12C16 15.4 14.8 18.6 12 21.5C9.2 18.6 8 15.4 8 12C8 8.6 9.2 5.4 12 2.5Z" />
  </svg>
);

const MobileAppBadgeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0c72d8" strokeWidth="2" aria-hidden="true">
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.2" />
    <path d="M10.5 5.5H13.5" strokeLinecap="round" />
    <circle cx="12" cy="18.2" r="1" fill="#0c72d8" stroke="none" />
  </svg>
);

const EcommerceBadgeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f58200" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 5H6L8.2 15.2H18.5L20.5 8H7" />
    <circle cx="9.2" cy="18.8" r="1.4" fill="#f58200" stroke="none" />
    <circle cx="17.5" cy="18.8" r="1.4" fill="#f58200" stroke="none" />
  </svg>
);

const SERVICES = [
  {
    title: 'Web Development',
    desc: 'Fast, secure and scalable web solutions.',
    link: '/services/web-development',
    tone: 'orange',
    Icon: WebServiceSvg,
  },
  {
    title: 'Mobile App Development',
    desc: 'Powerful mobile apps for Android & iOS.',
    link: '/mobileappdevelopment',
    tone: 'blue',
    Icon: MobileServiceSvg,
  },
  {
    title: 'E-commerce Solutions',
    desc: 'Grow your online store with smart solutions.',
    link: '/services/e-commerce',
    tone: 'purple',
    Icon: EcommerceServiceSvg,
  },
  {
    title: 'Cloud Services',
    desc: 'Leverage cloud for better scalability & performance.',
    link: '/services/cloud',
    tone: 'blue',
    Icon: CloudServiceSvg,
  },
  {
    title: 'IT Support & Maintenance',
    desc: 'Keep your systems running smoothly.',
    link: '/services/it-support',
    tone: 'blue',
    Icon: SupportServiceSvg,
  },
  {
    title: 'UI/UX Design',
    desc: 'Design visually appealing and user-friendly experiences.',
    link: '/services/ui-ux',
    tone: 'blue',
    Icon: UiUxServiceSvg,
  },
];

const DashboardThumb = () => (
  <svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="180" fill="#0b1d3a" />
    <rect x="16" y="12" width="288" height="156" rx="8" fill="#0f294d" stroke="#1e4273" />
    <rect x="24" y="22" width="52" height="136" rx="4" fill="#08172e" />
    <rect x="32" y="34" width="36" height="6" rx="2" fill="#38bdf8" />
    <rect x="32" y="50" width="28" height="5" rx="2" fill="#475569" />
    <rect x="32" y="62" width="32" height="5" rx="2" fill="#475569" />
    <rect x="32" y="74" width="24" height="5" rx="2" fill="#475569" />
    <rect x="86" y="22" width="98" height="64" rx="5" fill="#13335e" />
    <path d="M96 72L116 56L134 62L152 40L174 48" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <rect x="192" y="22" width="102" height="64" rx="5" fill="#13335e" />
    <circle cx="243" cy="54" r="20" stroke="#f58200" strokeWidth="6" strokeDasharray="85 45" fill="none" />
    <rect x="86" y="94" width="208" height="64" rx="5" fill="#13335e" />
    <rect x="98" y="130" width="18" height="20" rx="2" fill="#38bdf8" />
    <rect x="124" y="118" width="18" height="32" rx="2" fill="#f58200" />
    <rect x="150" y="124" width="18" height="26" rx="2" fill="#38bdf8" />
    <rect x="176" y="110" width="18" height="40" rx="2" fill="#22c55e" />
    <rect x="202" y="122" width="18" height="28" rx="2" fill="#38bdf8" />
  </svg>
);

const PROJECT_SLIDES = [
  [
    { title: 'Web App', Thumb: MernBlogThumb, BadgeIcon: WebAppBadgeIcon },
    { title: 'Mobile App', Thumb: EcommerceAppThumb, BadgeIcon: MobileAppBadgeIcon },
    { title: 'E-Commerce', Thumb: EcommerceStoreThumb, BadgeIcon: EcommerceBadgeIcon },
  ],
  [
    { title: 'Dashboard', Thumb: DashboardThumb, BadgeIcon: WebAppBadgeIcon },
    { title: 'SaaS Portal', Thumb: MernBlogThumb, BadgeIcon: WebAppBadgeIcon },
    { title: 'FinTech App', Thumb: EcommerceAppThumb, BadgeIcon: MobileAppBadgeIcon },
  ],
  [
    { title: 'Cloud ERP', Thumb: DashboardThumb, BadgeIcon: WebAppBadgeIcon },
    { title: 'Storefront', Thumb: EcommerceStoreThumb, BadgeIcon: EcommerceBadgeIcon },
    { title: 'Booking App', Thumb: EcommerceAppThumb, BadgeIcon: MobileAppBadgeIcon },
  ],
];

const TESTIMONIAL_SLIDES = [
  [
    {
      quote:
        'Sanmati Solution delivered our project beyond expectations. Their team is professional, skilled and always supportive.',
      name: 'Priya Shah',
      role: 'Founder, ABC Business',
      hair: '#222222',
      shirt: '#1d4ed8',
    },
    {
      quote:
        'Professional team, great support and innovative solutions. Truly a reliable IT partner for our digital growth.',
      name: 'Rahul Patel',
      role: 'Founder, GrowthHub',
      hair: '#1f2937',
      shirt: '#0f766e',
    },
  ],
  [
    {
      quote:
        'Amazing experience working with Sanmati Solution. Their work exceeded our expectations and launched right on schedule.',
      name: 'Neha Mehta',
      role: 'Director, DreamBiz',
      hair: '#3b2416',
      shirt: '#7c3aed',
    },
    {
      quote:
        'Clean architecture, responsive design, and fast communication throughout. Highly recommend them for web and mobile apps.',
      name: 'Arjun Desai',
      role: 'CEO, TechVision',
      hair: '#1e293b',
      shirt: '#0369a1',
    },
  ],
];

const AvatarPortrait = ({ hair, shirt }) => (
  <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
    <rect width="64" height="64" fill="#e8f0fc" />
    <path d="M12 64C12 50 20 44 32 44C44 44 52 50 52 64H12Z" fill={shirt} />
    <circle cx="32" cy="28" r="12" fill="#f3c6a5" />
    <path d="M20 26C20 17 25 13 32 13C39 13 44 17 44 26C42 21 38 19 32 19C26 19 22 21 20 26Z" fill={hair} />
    <circle cx="28" cy="28" r="1.3" fill="#1e293b" />
    <circle cx="36" cy="28" r="1.3" fill="#1e293b" />
    <path d="M29 33C30.5 34.5 33.5 34.5 35 33" stroke="#b46b4d" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

const SERVICE_ICON_MAP = {
  web: WebServiceSvg,
  mobile: MobileServiceSvg,
  ecommerce: EcommerceServiceSvg,
  cloud: CloudServiceSvg,
  support: SupportServiceSvg,
  uiux: UiUxServiceSvg,
};

export default function HomePage() {
  const { content, services, testimonials } = useSiteData();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const navServiceLinks =
    services.length > 0
      ? services.map((svc) => ({ title: svc.title, path: svc.link }))
      : SERVICES.map((svc) => ({ title: svc.title, path: svc.link }));
  const [introOpen, setIntroOpen] = useState(false);
  const [projectSlide, setProjectSlide] = useState(0);
  const [testiIdx, setTestiIdx] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const hero = content?.hero || {};
  const about = content?.about || {};
  const homeServices = content?.homeServices || {};
  const homeProjects = content?.homeProjects || {};
  const whyChoose = content?.whyChoose || {};
  const homeCta = content?.homeCta || {};

  const homeProjectSlides = React.useMemo(() => {
    const items = homeProjects.items || [];
    if (!items.length) return PROJECT_SLIDES;
    const slides = [];
    for (let i = 0; i < items.length; i += 3) {
      slides.push(
        items.slice(i, i + 3).map((item) => ({
          title: item.title,
          imageUrl: item.imageUrl,
          Thumb: () =>
            item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            ) : (
              <MernBlogThumb />
            ),
          BadgeIcon: WebAppBadgeIcon,
        }))
      );
    }
    return slides;
  }, [homeProjects.items]);

  const activeServices =
    services.length > 0
      ? services.map((svc) => ({
          title: svc.title,
          desc: svc.shortDesc || svc.description,
          link: svc.link,
          tone: svc.tone || 'blue',
          Icon: SERVICE_ICON_MAP[svc.iconKey] || WebServiceSvg,
        }))
      : SERVICES;

  const testimonialSlides = React.useMemo(() => {
    if (!testimonials.length) return TESTIMONIAL_SLIDES;
    const slides = [];
    for (let i = 0; i < testimonials.length; i += 2) {
      slides.push(testimonials.slice(i, i + 2));
    }
    return slides;
  }, [testimonials]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestiIdx((prev) => (prev + 1) % testimonialSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [testimonialSlides.length]);

  return (
    <div className="hp-root">
      {/* ================= HEADER + HERO UNIFIED ================= */}
      <div className="hp-hero-wrapper">
        <div
          className="hp-hero-bg-layer"
          style={hero.imageUrl ? { backgroundImage: `url('${hero.imageUrl}')` } : undefined}
        />
        <div className="hp-hero-gradient" />

        <header className={`hp-header${isScrolled ? ' scrolled' : ''}`}>
        <div className="hp-container hp-header-inner">
          <Link to="/" className="hp-brand" aria-label="Sanmati Solution Home">
            <img src="/img/logo-BgRemove.jpeg" alt="Sanmati Solution" />
          </Link>

          <nav className="hp-nav" aria-label="Main navigation">
            <Link to="/" className="hp-nav-link active">
              Home
            </Link>

            <div
              className={`hp-services-dropdown-wrap${servicesOpen ? ' open' : ''}`}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link
                to="/services"
                className="hp-nav-link"
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                Services
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 4.5L6 8L9.5 4.5" stroke="#082653" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>

              {servicesOpen && (
                <div className="hp-dropdown-menu">
                  <Link
                    to="/services"
                    className="hp-dropdown-item hp-dropdown-all"
                    onClick={() => setServicesOpen(false)}
                  >
                    All Services
                  </Link>
                  {navServiceLinks.map((svc) => (
                    <Link
                      key={svc.path}
                      to={svc.path}
                      className="hp-dropdown-item"
                      onClick={() => setServicesOpen(false)}
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/about" className="hp-nav-link">
              About
            </Link>
            <Link to="/contact" className="hp-nav-link">
              Contact
            </Link>
          </nav>

          <a href="#contact" className="hp-btn hp-btn-orange hp-header-cta">
            Get In Touch
            <ArrowRight size={14} color="#ffffff" />
          </a>

          <button
            type="button"
            className="hp-mobile-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              {mobileMenuOpen ? (
                <path d="M6 6L18 18M18 6L6 18" stroke="#06295a" strokeWidth="2.2" strokeLinecap="round" />
              ) : (
                <path d="M4 7H20M4 12H20M4 17H20" stroke="#06295a" strokeWidth="2.2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="hp-mobile-menu">
            <Link to="/" className="hp-nav-link active" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <div className="hp-mobile-services">
              <button
                type="button"
                className={`hp-mobile-services-btn${mobileServicesOpen ? ' open' : ''}`}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
              >
                <span>Services</span>
                <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {mobileServicesOpen && (
                <div className="hp-mobile-submenu">
                  <Link
                    to="/services"
                    className="hp-mobile-subitem"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileServicesOpen(false);
                    }}
                  >
                    All Services
                  </Link>
                  {navServiceLinks.map((svc) => (
                    <Link
                      key={svc.path}
                      to={svc.path}
                      className="hp-mobile-subitem"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileServicesOpen(false);
                      }}
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/about" className="hp-nav-link" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <Link to="/contact" className="hp-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <a href="#contact" className="hp-btn hp-btn-orange" onClick={() => setMobileMenuOpen(false)}>
              Get In Touch <ArrowRight size={14} color="#ffffff" />
            </a>
          </div>
        )}
      </header>

        {/* ================= HERO ================= */}
        <section className="hp-hero" id="home">
          {/* Left decorative orange & navy crescent curves */}
          <svg className="hp-hero-wave-left" viewBox="0 0 86 315" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="leftOrangeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff9b1a" />
                <stop offset="100%" stopColor="#f57c00" />
              </linearGradient>
              <linearGradient id="leftNavyGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#074a9e" />
                <stop offset="100%" stopColor="#042b66" />
              </linearGradient>
            </defs>
            {/* Outer unified smooth convex arc */}
            <path d="M0 0C36 48 64 104 79 162C46 130 20 105 0 88V0Z" fill="url(#leftOrangeGrad)" />
            {/* Thin crisp 2.5px white separator arc */}
            <path d="M0 88C22 107 49 132 79 162C79.8 164.5 80.2 167 80.5 169.5C50 138 22 112 0 94V88Z" fill="#ffffff" />
            {/* Deep navy lower crescent */}
            <path d="M0 94C24 114 52 140 80.5 169.5C83 218 52 266 0 315V94Z" fill="url(#leftNavyGrad)" />
          </svg>

          {/* Right decorative dark navy & orange swoop */}
          <svg className="hp-hero-wave-right" viewBox="0 0 170 225" preserveAspectRatio="none" aria-hidden="true">
            <path d="M170 24C122 84 72 152 12 225H170V24Z" fill="#06295a" />
            <path d="M170 112C128 152 84 192 38 225H170V112Z" fill="#f58200" />
          </svg>

          {/* Smooth bottom white wave */}
          <svg className="hp-hero-bottom-curve" viewBox="0 0 1440 46" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 16C340 46 880 46 1440 8V46H0V16Z" fill="#ffffff" />
          </svg>

          <div className="hp-container hp-hero-inner">
            <div className="hp-hero-copy">
              <div className="hp-pill-tag">
                <PaperPlaneIcon size={15} />
                <span>Innovate</span>
                <span className="hp-pill-dot">•</span>
                <span>Build</span>
                <span className="hp-pill-dot">•</span>
                <span>Grow</span>
              </div>

              <h1>
                {hero.titleLine1 || 'Simplifying Technology,'}
                <br />
                <span>{hero.titleHighlight || 'Amplifying'}</span> {hero.titleSuffix || 'Success.'}
              </h1>

              <p className="hp-hero-desc">
                {hero.description ||
                  'Sanmati Solution is your trusted IT partner for innovative web solutions, scalable applications and digital transformation.'}
              </p>

              <div className="hp-hero-actions">
                <a href="#services" className="hp-btn hp-btn-orange">
                  Explore Services
                  <ArrowRight size={15} color="#ffffff" />
                </a>
                <Link to="/contact" className="hp-btn hp-btn-outline">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5v-8z"
                      fill="#082653"
                    />
                    <circle cx="9" cy="9.5" r="1.2" fill="#ffffff" />
                    <circle cx="12" cy="9.5" r="1.2" fill="#ffffff" />
                    <circle cx="15" cy="9.5" r="1.2" fill="#ffffff" />
                  </svg>
                  Let&apos;s Talk
                </Link>
              </div>
            </div>

            <div className="hp-tech-cluster" aria-label="Core technologies">
              <div className="hp-tech-card" title="Full-Stack Web Engineering">
                <CodeBracketsSvg />
              </div>
              <div className="hp-tech-card" title="React">
                <ReactLogoSvg />
              </div>
              <div className="hp-tech-card" title="JavaScript / Node.js">
                <JsHexagonSvg />
              </div>
              <div className="hp-tech-card" title="MongoDB">
                <LeafSvg />
              </div>
            </div>
          </div>
        </section>
      </div>

      <main>
        {/* ================= SERVICES ================= */}
        <section className="hp-services" id="services">
          {/* Soft light-blue decorative edge waves with seamless top fade */}
          <svg className="hp-services-wave-left" viewBox="0 0 220 420" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="svcWaveLeftGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8f1fc" stopOpacity="0" />
                <stop offset="28%" stopColor="#e8f1fc" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#dfecfb" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M0 30C42 78 52 178 78 288C100 360 148 398 190 420H0V30Z" fill="url(#svcWaveLeftGrad)" />
            <path d="M0 190C36 250 74 340 135 420H0V190Z" fill="#dfecfb" opacity="0.6" />
          </svg>

          <svg className="hp-services-wave-right-bg" viewBox="0 0 260 420" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="svcWaveRightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8f1fc" stopOpacity="0" />
                <stop offset="28%" stopColor="#e8f1fc" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#dfecfb" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M260 40C205 110 195 215 218 305C232 360 205 398 155 420H260V40Z" fill="url(#svcWaveRightGrad)" />
            <path d="M260 195C218 265 170 355 95 420H260V195Z" fill="#dfecfb" opacity="0.65" />
          </svg>

          <div className="hp-dots-left-services">
            <DotGrid rows={4} cols={4} />
          </div>
          <div className="hp-dots-right">
            <DotGrid rows={5} cols={4} />
          </div>

          <svg className="hp-services-wave-bottom" viewBox="0 0 150 92" preserveAspectRatio="none" aria-hidden="true">
            <path d="M150 18C118 52 72 78 18 92H150V18Z" fill="#f58200" />
            <path d="M150 42C122 66 90 82 54 92H150V42Z" fill="#063370" />
          </svg>

          <div className="hp-container">
            <div className="hp-eyebrow">
              <span className="hp-eyebrow-line" />
              <span>Our Services</span>
              <span className="hp-eyebrow-line" />
            </div>
            <h2 className="hp-section-title">
              {homeServices.title || 'Powering Your Business with Technology'}
            </h2>
            <p className="hp-section-sub">
              {homeServices.subtitle || 'End-to-end IT solutions to build, scale and grow your business.'}
            </p>

            <div className="hp-service-grid">
              {activeServices.slice(0, 6).map((svc) => {
                const IconComp = svc.Icon;
                return (
                  <Link key={svc.title} to={svc.link} className="hp-service-card">
                    <div className={`hp-service-icon-wrap ${svc.tone}`}>
                      <div className="hp-service-icon-inner">
                        <IconComp />
                      </div>
                    </div>
                    <div className="hp-service-body">
                      <h3>{svc.title}</h3>
                      <p>{svc.desc}</p>
                      <span className="hp-learn-more">
                        Learn More
                        <ArrowRight size={13} color="#082653" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
              <Link to="/services" className="hp-btn hp-btn-orange">
                View More Services
                <ArrowRight size={14} color="#ffffff" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="hp-about" id="about">
          <div className="hp-container hp-about-grid">
            <div className="hp-about-media">
              <img src={about.imageUrl || '/img/about us.png'} alt="Sanmati Solution office" />
            </div>

            <div className="hp-about-copy">
              <div className="hp-about-eyebrow">
                <span className="hp-eyebrow-line" />
                <span>About Sanmati Solution</span>
              </div>
              <h2>
                {about.title || (
                  <>
                    Your Technology Partner
                    <br />
                    for a Smarter Tomorrow
                  </>
                )}
              </h2>
              <p>
                {about.description1 ||
                  'We are a passionate team of developers, designers and problem-solvers, dedicated to delivering innovative and reliable IT solutions. From web and mobile applications to cloud services, we help businesses grow in the digital world.'}
              </p>

              <ul className="hp-checks">
                {(about.checks?.length
                  ? about.checks
                  : ['Innovation Driven', 'Quality Assured', 'Client Focused']
                ).map((chk, idx) => (
                  <li key={idx}>
                    <span className="hp-check-badge"><CheckIcon /></span>
                    {chk}
                  </li>
                ))}
              </ul>

              <Link to="/about" className="hp-btn hp-btn-dark">
                Know More About Us
                <ArrowRight size={14} color="#ffffff" />
              </Link>
            </div>

            <aside className="hp-about-stats-card" aria-label="Company achievements">
              <div className="hp-about-stat-row">
                <div className="hp-about-stat-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="8" r="3" fill="#f58200" />
                    <path d="M6.5 18.5C6.5 15.5 9 13.5 12 13.5C15 13.5 17.5 15.5 17.5 18.5V19.5H6.5V18.5Z" fill="#f58200" />
                    <circle cx="5.5" cy="10" r="2.2" fill="#f58200" opacity="0.85" />
                    <circle cx="18.5" cy="10" r="2.2" fill="#f58200" opacity="0.85" />
                  </svg>
                </div>
                <div>
                  <div className="hp-about-stat-num">{about.homeStats?.[0]?.value || '500+'}</div>
                  <div className="hp-about-stat-label">{about.homeStats?.[0]?.label || 'Happy Clients'}</div>
                </div>
              </div>

              <div className="hp-about-stat-row">
                <div className="hp-about-stat-icon">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="7" width="18" height="13" rx="2.5" fill="#f58200" />
                    <path d="M8.5 7V5.5C8.5 4.4 9.4 3.5 10.5 3.5H13.5C14.6 3.5 15.5 4.4 15.5 5.5V7" stroke="#f58200" strokeWidth="2" />
                    <path d="M3 12H21" stroke="#fff0dc" strokeWidth="1.5" />
                  </svg>
                </div>
                <div>
                  <div className="hp-about-stat-num">{about.homeStats?.[1]?.value || '100+'}</div>
                  <div className="hp-about-stat-label">{about.homeStats?.[1]?.label || 'Projects Delivered'}</div>
                </div>
              </div>

              <div className="hp-about-stat-row">
                <div className="hp-about-stat-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="9.5" r="5" fill="#f58200" />
                    <path d="M9.5 14L8 20.5L12 18.5L16 20.5L14.5 14" fill="#f58200" />
                  </svg>
                </div>
                <div>
                  <div className="hp-about-stat-num">{about.homeStats?.[2]?.value || '4+'}</div>
                  <div className="hp-about-stat-label">{about.homeStats?.[2]?.label || 'Years of Experience'}</div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section className="hp-projects" id="projects">
          <svg className="hp-projects-bg-wave" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="projWaveGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#eef5fe" stopOpacity="0.2" />
                <stop offset="65%" stopColor="#e6f0fc" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#dce9fb" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path d="M1440 0C1320 55 1230 145 1135 235C1020 342 820 375 560 365C320 355 150 325 0 385V400H1440V0Z" fill="url(#projWaveGrad)" />
            <path d="M0 320C180 355 390 385 680 370C980 355 1220 265 1440 165V400H0V320Z" fill="#e9f2fd" opacity="0.55" />
          </svg>

          <div className="hp-container">
            <div className="hp-eyebrow">
              <span className="hp-eyebrow-line" />
              <span>Our Projects</span>
              <span className="hp-eyebrow-line" />
            </div>
            <h2 className="hp-section-title">{homeProjects.title || 'Turning Ideas into Reality'}</h2>
            <p className="hp-section-sub">
              {homeProjects.subtitle || 'Explore some of our recent projects and digital solutions.'}
            </p>

            <div className="hp-projects-layout">
              <div className="hp-projects-slider-wrap">
                <div
                  className="hp-projects-track"
                  style={{ transform: `translateX(-${projectSlide * 100}%)` }}
                >
                  {homeProjectSlides.map((slide, slideIdx) => (
                    <div key={slideIdx} className="hp-projects-slide">
                      {slide.map((project) => (
                        <article key={`${slideIdx}-${project.title}`} className="hp-project-card">
                          <div className="hp-project-thumb">
                            {project.Thumb()}
                          </div>
                          <div className="hp-project-badge">
                            {project.BadgeIcon()}
                            <span>{project.title}</span>
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="hp-project-dots" role="tablist" aria-label="Project slides">
                  {homeProjectSlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={projectSlide === idx}
                      aria-label={`Slide ${idx + 1}`}
                      className={`hp-project-dot${projectSlide === idx ? ' active' : ''}`}
                      onClick={() => setProjectSlide(idx)}
                    />
                  ))}
                </div>
              </div>

              <aside className="hp-project-cta-card">
                <svg className="hp-project-cta-trail" viewBox="0 0 115 155" fill="none" aria-hidden="true">
                  <defs>
                    <mask id="ctaTrailMask">
                      <path
                        d="M4 142C14 137 32 128 48 112C68 92 64 58 44 62C22 66 32 94 56 80C78 66 68 38 94 18"
                        stroke="#ffffff"
                        strokeWidth="5"
                        strokeLinecap="round"
                        pathLength="100"
                        strokeDasharray="100"
                        strokeDashoffset="100"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          values="100;0;0"
                          keyTimes="0;0.545;1"
                          dur="4.4s"
                          repeatCount="indefinite"
                          calcMode="spline"
                          keySplines="0.42 0 0.58 1;0 0 1 1"
                        />
                      </path>
                    </mask>
                  </defs>
                  <path
                    id="ctaPlanePath"
                    d="M4 142C14 137 32 128 48 112C68 92 64 58 44 62C22 66 32 94 56 80C78 66 68 38 94 18"
                    stroke="#6ea8fe"
                    strokeOpacity="0.55"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    mask="url(#ctaTrailMask)"
                  />
                  <g className="hp-cta-plane-cycle">
                    <path d="M13 0L-9 -8.5L-5.5 0L-9 8.5Z" fill="#f58200" />
                    <path d="M-5.5 0L13 0" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
                    <animateMotion
                      dur="4.4s"
                      repeatCount="indefinite"
                      rotate="auto"
                      keyPoints="0;1;1"
                      keyTimes="0;0.545;1"
                      calcMode="spline"
                      keySplines="0.42 0 0.58 1;0 0 1 1"
                    >
                      <mpath href="#ctaPlanePath" />
                    </animateMotion>
                  </g>
                </svg>

                <div>
                  <h3>
                    {homeProjects.ctaTitle || (
                      <>
                        Have an Idea?
                        <br />
                        Let&apos;s Build It Together
                      </>
                    )}
                  </h3>
                  <p>
                    {homeProjects.ctaDesc ||
                      'Turn your ideas into powerful digital solutions with Sanmati Solution.'}
                  </p>
                </div>

                <Link to="/contact" className="hp-btn hp-btn-orange">
                  Discuss Your Project
                  <ArrowRight size={14} color="#ffffff" />
                </Link>
              </aside>
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE US + CLIENT SAYS + OUR IMPACT ================= */}
        <section className="hp-triple-section" id="why-choose-us">
          <div className="hp-container hp-triple-grid">
            {/* Left Column: Why Choose Us */}
            <div className="hp-why-col">
              <div className="hp-why-eyebrow">
                <span />
                Why Choose Us
              </div>
              <h2>
                {whyChoose.title || (
                  <>
                    Your Growth,
                    <br />
                    Our Commitment
                  </>
                )}
              </h2>
              <p className="hp-why-desc">
                {whyChoose.description ||
                  'We focus on quality, innovation and long-term partnership to help you achieve more.'}
              </p>

              <div className="hp-why-icons-row">
                <div className="hp-why-badge-item">
                  <div className="hp-why-circle">
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <circle cx="18" cy="12" r="4" fill="#f58200" />
                      <path d="M11 26C11 22 14.1 19 18 19C21.9 19 25 22 25 26V28H11V26Z" fill="#f58200" />
                      <circle cx="9.5" cy="14.5" r="2.6" fill="#f58200" opacity="0.85" />
                      <path d="M4.5 26C4.5 23 6.8 20.8 9.5 20.8" stroke="#f58200" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="26.5" cy="14.5" r="2.6" fill="#f58200" opacity="0.85" />
                      <path d="M31.5 26C31.5 23 29.2 20.8 26.5 20.8" stroke="#f58200" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span>{whyChoose.badges?.[0] || 'Expert Team'}</span>
                </div>

                <div className="hp-why-badge-item">
                  <div className="hp-why-circle">
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <path d="M15 5H21M18 5V8" stroke="#f58200" strokeWidth="2.6" strokeLinecap="round" />
                      <circle cx="18" cy="19.5" r="10.5" stroke="#f58200" strokeWidth="2.6" />
                      <path d="M18 14V19.5L22 22" stroke="#f58200" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span>{whyChoose.badges?.[1] || 'On-Time Delivery'}</span>
                </div>

                <div className="hp-why-badge-item">
                  <div className="hp-why-circle">
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <rect x="7" y="21" width="4.5" height="8" rx="1" fill="#f58200" />
                      <rect x="14.5" y="16" width="4.5" height="13" rx="1" fill="#f58200" />
                      <rect x="22" y="11" width="4.5" height="18" rx="1" fill="#f58200" />
                      <path d="M7 16L15.5 9.5L20 12.5L28 6.5M28 6.5H23.5M28 6.5V11" stroke="#f58200" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span>{whyChoose.badges?.[2] || 'Scalable Solutions'}</span>
                </div>

                <div className="hp-why-badge-item">
                  <div className="hp-why-circle">
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <path d="M8 18C8 12.5 12.5 8 18 8C23.5 8 28 12.5 28 18" stroke="#f58200" strokeWidth="2.6" strokeLinecap="round" />
                      <rect x="6" y="17" width="4.5" height="7.5" rx="2" fill="#f58200" />
                      <rect x="25.5" y="17" width="4.5" height="7.5" rx="2" fill="#f58200" />
                      <path d="M27.5 24.5C27.5 27.5 24.5 29.5 20.5 29.5H18" stroke="#f58200" strokeWidth="2.3" strokeLinecap="round" />
                      <circle cx="18" cy="18" r="4.5" fill="#ffe6c7" />
                      <path d="M18 15.5V18L19.8 19.2" stroke="#f58200" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span>{whyChoose.badges?.[3] || '24/7 Support'}</span>
                </div>
              </div>
            </div>

            {/* Middle Column: What Our Clients Say */}
            <div className="hp-testi-box">
              <div>
                <div className="hp-testi-head">
                  <svg width="22" height="20" viewBox="0 0 24 22" fill="none" aria-hidden="true">
                    <path d="M11 3C6 3 2 6.6 2 11C2 13.1 2.9 15 4.4 16.4L3 20L7.2 18.4C8.4 18.8 9.7 19 11 19C16 19 20 15.4 20 11C20 6.6 16 3 11 3Z" fill="#f58200" />
                    <path d="M17 7C19.8 7.8 22 10.1 22 13C22 14.5 21.4 15.8 20.4 16.9L21.5 19.5L18.5 18.4" fill="#ffb155" />
                  </svg>
                  <h3>What Our Clients Say</h3>
                </div>

                <div key={testiIdx} className="hp-testi-cards-pair">
                  {(testimonialSlides[testiIdx % testimonialSlides.length] || []).map((item) => (
                    <div key={item._id || item.name} className="hp-testi-quote-card">
                      <div className="hp-testi-quote-text">
                        <span className="hp-testi-quote-icon">“</span>
                        <span>{item.quote}</span>
                      </div>

                      <div className="hp-testi-meta">
                        <div className="hp-testi-person">
                          <div className="hp-testi-avatar-sm">
                            <AvatarPortrait hair={item.hair} shirt={item.shirt} />
                          </div>
                          <div>
                            <div className="hp-testi-name">{item.name}</div>
                            <div className="hp-testi-role">{item.role}</div>
                          </div>
                        </div>

                        <div className="hp-testi-stars" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, sIdx) => (
                            <svg key={sIdx} width="11" height="11" viewBox="0 0 20 20" fill="#f58200" aria-hidden="true">
                              <path d="M10 1.5L12.6 6.8L18.5 7.6L14.2 11.8L15.2 17.6L10 14.8L4.8 17.6L5.8 11.8L1.5 7.6L7.4 6.8L10 1.5Z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hp-testi-dots" role="tablist" aria-label="Client testimonials">
                {testimonialSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={testiIdx === idx}
                    aria-label={`Testimonials slide ${idx + 1}`}
                    className={`hp-testi-dot${testiIdx === idx ? ' active' : ''}`}
                    onClick={() => setTestiIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= GET IN TOUCH PILL BANNER ================= */}
        <section className="hp-contact-section" id="contact">
          <svg className="hp-contact-corner-swoop" viewBox="0 0 120 75" preserveAspectRatio="none" aria-hidden="true">
            <path d="M35 75C68 56 96 34 120 0V75H35Z" fill="#f58200" />
            <path d="M72 75C94 58 108 42 120 24V75H72Z" fill="#06295a" />
          </svg>

          <div className="hp-container">
            <div className="hp-contact-pill">
              <div className="hp-contact-pill-left">
                <svg width="44" height="34" viewBox="0 0 46 34" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="42" height="30" rx="5" stroke="#ffffff" strokeWidth="2.4" />
                  <path d="M3 4L23 19L43 4" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <h2>{homeCta.title || 'Get in Touch'}</h2>
                  <p>
                    {homeCta.description || (
                      <>
                        Have any questions or need a custom solution?
                        <br />
                        We&apos;d love to hear from you.
                      </>
                    )}
                  </p>
                </div>
              </div>

              <Link to="/contact" className="hp-btn hp-btn-orange">
                {homeCta.buttonText || 'Contact Us'}
                <ArrowRight size={14} color="#ffffff" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <Footer />

      {/* ================= WATCH INTRO MODAL ================= */}
      {introOpen && (
        <div className="hp-modal-backdrop" onClick={() => setIntroOpen(false)}>
          <div className="hp-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="hp-modal-close"
              onClick={() => setIntroOpen(false)}
              aria-label="Close modal"
            >
              ✕
            </button>
            <div className="hp-about-eyebrow">
              <PaperPlaneIcon size={15} />
              <span>Sanmati Solution</span>
            </div>
            <h3 style={{ fontSize: '22px', margin: '6px 0 10px', color: '#082653' }}>
              Simplifying Technology, Amplifying Success.
            </h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#364f73', marginBottom: '18px' }}>
              With 4+ years of experience, 100+ delivered projects, and 500+ happy clients, Sanmati Solution builds high-performance web applications, mobile apps, e-commerce platforms, and cloud architectures tailored for growth.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/about" className="hp-btn hp-btn-dark" onClick={() => setIntroOpen(false)}>
                Explore About Us <ArrowRight size={14} color="#ffffff" />
              </Link>
              <a href="#contact" className="hp-btn hp-btn-orange" onClick={() => setIntroOpen(false)}>
                Start a Project <ArrowRight size={14} color="#ffffff" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
