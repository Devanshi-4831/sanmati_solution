import React from 'react';

const ICON_ROCKET = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M14.5 3.5c3.5 0 5.5 2 5.5 5.5 0 4.8-4.8 8.8-8.8 10L6 13.8c1.2-4 5.2-10.3 8.5-10.3z" fill="#ff7900" />
    <circle cx="14.5" cy="9.5" r="1.7" fill="#ffffff" />
    <path d="M7 16l-3 4 4-3" stroke="#ff7900" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ICON_SHIELD = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" fill="#10b981" />
    <path d="M9 12l2 2 4-4" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ICON_DEVICES = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4" y="4" width="11" height="16" rx="2" stroke="#0c72d8" strokeWidth="2" />
    <rect x="11" y="8" width="9" height="12" rx="2" fill="#e8f1fe" stroke="#0c72d8" strokeWidth="2" />
  </svg>
);

const ICON_SCALE = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="9" y="4" width="6" height="5" rx="1" fill="#0c72d8" />
    <rect x="4" y="14" width="6" height="5" rx="1" fill="#3b82f6" />
    <rect x="14" y="14" width="6" height="5" rx="1" fill="#3b82f6" />
    <path d="M12 9v2.5M7 14v-2.5h10V14" stroke="#0c72d8" strokeWidth="1.8" />
  </svg>
);

const ICON_HEADSET = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 13v-1a7 7 0 0 1 14 0v1" stroke="#0c72d8" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="3" y="12" width="4" height="6" rx="2" fill="#0c72d8" />
    <rect x="17" y="12" width="4" height="6" rx="2" fill="#0c72d8" />
    <path d="M19 18c0 2-2 3-5 3" stroke="#0c72d8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ICON_BOLT = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#ff7900" />
  </svg>
);

const ICON_BRUSH = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M18.5 3.5a2.1 2.1 0 0 1 2 2l-9.5 9.5-3-3 9.5-9.5z" fill="#ff7900" />
    <path d="M8 14c-2.2 0-4 1.8-4 4 0 1-.8 2-2 2 1.8 1.2 4.5 1 6-.5a4 4 0 0 0 0-5.5z" fill="#fb923c" />
  </svg>
);

const STEP_DISCUSS = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-3.5 3v-3H6a2 2 0 0 1-2-2V6z" fill="#09264f" />
    <path d="M17 9h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1v2l-2.5-2h-2" stroke="#09264f" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const STEP_PLAN = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3v1.5M5.6 5.6l1.1 1.1M18.4 5.6l-1.1 1.1M3 12h1.5M19.5 12H21" stroke="#09264f" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M8.5 13.8a4.5 4.5 0 1 1 7 0c-.8.9-1.2 1.7-1.3 2.7H9.8c-.1-1-.5-1.8-1.3-2.7z" stroke="#09264f" strokeWidth="1.9" />
    <path d="M10 19h4" stroke="#09264f" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const STEP_CODE = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8.5 8.5L4.5 12l4 3.5M15.5 8.5l4 3.5-4 3.5M13.2 7l-2.4 10" stroke="#09264f" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const STEP_CHECK = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" fill="#10b981" />
    <path d="M8.5 12l2.4 2.4 4.6-4.8" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const STEP_LAUNCH = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M14.5 4.5c3.5 0 5 1.5 5 5 0 4.5-4.5 8-8 9l-4.5-4.5c1-3.5 4.5-9.5 7.5-9.5z" fill="#09264f" />
    <circle cx="14.5" cy="9.5" r="1.5" fill="#ffffff" />
  </svg>
);

const STEP_SEARCH = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="6" stroke="#09264f" strokeWidth="2.2" />
    <path d="M15.5 15.5L20 20" stroke="#09264f" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const STEP_GEAR = (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="3.2" stroke="#09264f" strokeWidth="2.2" />
    <path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6" stroke="#09264f" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const TECH_REACT = (
  <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="2.8" fill="#00d1f7" />
    <ellipse cx="18" cy="18" rx="14" ry="5.5" stroke="#00d1f7" strokeWidth="1.7" />
    <ellipse cx="18" cy="18" rx="14" ry="5.5" transform="rotate(60 18 18)" stroke="#00d1f7" strokeWidth="1.7" />
    <ellipse cx="18" cy="18" rx="14" ry="5.5" transform="rotate(120 18 18)" stroke="#00d1f7" strokeWidth="1.7" />
  </svg>
);

const TECH_NEXT = (
  <svg width="50" height="50" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="14" fill="#111827" />
    <text x="18" y="22.5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">N</text>
  </svg>
);

const TECH_TAILWIND = (
  <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M10 15c1.5-4 4.2-6 8-6 5.2 0 5.8 4 8.5 4.6 1.8.4 3.3-.2 4.5-1.6-1.5 4-4.2 6-8 6-5.2 0-5.8-4-8.5-4.6-1.8-.4-3.3.2-4.5 1.6zM5 23c1.5-4 4.2-6 8-6 5.2 0 5.8 4 8.5 4.6 1.8.4 3.3-.2 4.5-1.6-1.5 4-4.2 6-8 6-5.2 0-5.8-4-8.5-4.6-1.8-.4-3.3.2-4.5 1.6z" fill="#38bdf8" />
  </svg>
);

const TECH_NODE = (
  <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M18 4l11.5 6.6v13.2L18 30.4 6.5 23.8V10.6L18 4z" fill="#62a846" fillOpacity="0.16" stroke="#539e43" strokeWidth="2.1" />
    <text x="18" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#43853d">JS</text>
  </svg>
);

const TECH_MONGO = (
  <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M18 4c3.6 4.8 6.5 9.2 6.5 14.5 0 4.6-2.4 8-6.5 11.2-4.1-3.2-6.5-6.6-6.5-11.2C11.5 13.2 14.4 8.8 18 4z" fill="#499d4a" />
  </svg>
);

const TECH_HTML = (
  <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M7 6h22l-2 22-9 3-9-3L7 6z" fill="#e44d26" />
    <path d="M11.5 12h13l-.4 3h-9l.3 3h8.4l-.8 7.5-5 1.7-5-1.7-.3-3.5h3l.2 1.6 2.1.7 2.1-.7.3-2.6H12L11.5 12z" fill="#ffffff" />
  </svg>
);

const TECH_PHP = (
  <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <ellipse cx="18" cy="18" rx="15" ry="9.2" fill="#777bb3" />
    <text x="18" y="21.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1f2344" fontStyle="italic">php</text>
  </svg>
);

const TECH_FLUTTER = (
  <svg width="52" height="52" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M20 5L8 17l4 4L28 5h-8z" fill="#47c5fb" />
    <path d="M20 19l-6 6 4 4 10-10h-8z" fill="#00569e" />
    <path d="M14 25l4-4 4 4-4 4-4-4z" fill="#00b5f8" />
  </svg>
);

const TECH_SHOPIFY = (
  <svg width="52" height="52" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M9 11l18-2 2 20-11 2-11-3 2-17z" fill="#95bf47" />
    <text x="18" y="23" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">S</text>
  </svg>
);

const TECH_WOO = (
  <svg width="56" height="56" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <rect x="3" y="9" width="30" height="17" rx="5" fill="#7f54b3" />
    <text x="18" y="21" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">Woo</text>
  </svg>
);

const TECH_MAGENTO = (
  <svg width="52" height="52" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M18 4l12 7v14l-4 2.3V13.3L18 8.7l-8 4.6v14L6 25V11l12-7z" fill="#f46f25" />
    <path d="M18 13l3 1.7V29l-3 1.8-3-1.8V14.7L18 13z" fill="#f46f25" />
  </svg>
);

const TECH_LARAVEL = (
  <svg width="52" height="52" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M7 10l6-3 6 3v12l6-3v-7l5-2.5v10l-11 6-12-6V10z" stroke="#ff2d20" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
  </svg>
);

const TECH_STRIPE = (
  <svg width="52" height="52" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <rect x="5" y="5" width="26" height="26" rx="7" fill="#635bff" />
    <text x="18" y="23" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ffffff">S</text>
  </svg>
);

const TECH_BADGE = (label, bg, color) => (
  <svg width="64" height="44" viewBox="0 0 64 44" fill="none" aria-hidden="true">
    <rect x="2" y="4" width="60" height="36" rx="8" fill={bg} />
    <text x="32" y="26" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={color}>
      {label}
    </text>
  </svg>
);

export const SERVICE_DETAILS = {
  'web-development': {
    breadcrumb: 'Web Development',
    heroWhite: 'Web',
    heroOrange: 'Development',
    heroSubtitle: 'Turn Your Ideas into Powerful Digital Solutions',
    introTitleParts: ['Build, Innovate & Grow', 'with Our ', 'Web Development', ' Services'],
    introDesc:
      'We create modern, responsive and high-performing websites and web applications that help your business stand out, engage more customers and achieve your goals.',
    showcaseImg: '/img/services/web development/img.png',
    featuresHeading: ['Why Choose Our ', 'Web Development', ' Services?'],
    features: [
      { title: 'High Performance', desc: 'Lightning-fast websites for a seamless experience.', bg: '#fff3e6', icon: ICON_ROCKET },
      { title: 'Top-Notch Security', desc: 'Keep your business and users safe.', bg: '#e7f8ef', icon: ICON_SHIELD },
      { title: 'Fully Responsive', desc: 'Looks great on every device.', bg: '#e8f1fe', icon: ICON_DEVICES },
      { title: 'Scalable Solutions', desc: 'Grow without limits.', bg: '#e8f1fe', icon: ICON_SCALE },
      { title: 'Dedicated Support', desc: "We're here whenever you need us.", bg: '#e8f1fe', icon: ICON_HEADSET },
    ],
    processTitle: ['Our Web Development', 'Process'],
    processDesc: 'A smooth and transparent process to turn your ideas into a successful digital product.',
    steps: [
      { num: '01', title: 'Discuss', desc: 'Share your ideas and requirements.', icon: STEP_DISCUSS },
      { num: '02', title: 'Plan', desc: 'Get a tailored strategy.', icon: STEP_PLAN },
      { num: '03', title: 'Develop', desc: 'Build your website with best practices.', icon: STEP_CODE },
      { num: '04', title: 'Test', desc: 'Ensure quality and performance.', icon: STEP_CHECK },
      { num: '05', title: 'Launch', desc: 'Go live and grow.', icon: STEP_LAUNCH },
    ],
    techDesc: 'We work with modern technologies to build future-ready web solutions.',
    techStack: [
      { name: 'React', icon: TECH_REACT },
      { name: 'Next.js', icon: TECH_NEXT },
      { name: 'Tailwind CSS', icon: TECH_TAILWIND },
      { name: 'Node.js', icon: TECH_NODE },
      { name: 'MongoDB', icon: TECH_MONGO },
      { name: 'HTML5', icon: TECH_HTML },
      { name: 'PHP', icon: TECH_PHP },
    ],
    projectsTitle: ['Explore Our', 'Recent Projects'],
    projectsDesc: 'Check out some of our successful web development projects.',
    projectSlides: [
      [
        { title: 'Business Dashboard', type: 'Web Application', accent: '#2563eb', bg: '#eef4ff' },
        { title: 'E-Commerce Store', type: 'Web Application', accent: '#ff7900', bg: '#fff4e8' },
        { title: 'Creative Portfolio', type: 'Website', accent: '#0ea5e9', bg: '#e8f6ff' },
      ],
      [
        { title: 'SaaS Analytics Portal', type: 'React Web App', accent: '#6366f1', bg: '#eef0ff' },
        { title: 'Corporate Booking App', type: 'Full-Stack Web', accent: '#10b981', bg: '#e8f8f0' },
        { title: 'Admin ERP System', type: 'Enterprise Web', accent: '#09264f', bg: '#eaf0f8' },
      ],
    ],
    ctaTitle: ["Let's Build Something", 'Great Together!'],
    ctaDesc: "Have a project in mind? Get in touch with our team and let's bring your ideas to life.",
  },

  'e-commerce': {
    breadcrumb: 'E-commerce Solutions',
    heroWhite: 'E-Commerce',
    heroOrange: 'Solutions',
    heroSubtitle: 'Build, Launch and Grow Your Online Business',
    introTitleParts: ['Powerful ', 'E-Commerce', ' Solutions for Your Business'],
    introDesc:
      'We build scalable, secure and user-friendly e-commerce platforms that help you sell more, grow faster and deliver an exceptional shopping experience.',
    showcaseImg: '/img/services/e-commerce/img.png',
    featuresHeading: ['Why Choose Our ', 'E-Commerce', ' Solutions?'],
    features: [
      { title: 'Custom Platforms', desc: 'Tailored to your business needs.', bg: '#fff3e6', icon: ICON_ROCKET },
      { title: 'Secure & Reliable', desc: 'Your data and transactions are always safe.', bg: '#e7f8ef', icon: ICON_SHIELD },
      { title: 'Scalable Growth', desc: 'Grow your store without limits.', bg: '#e8f1fe', icon: ICON_SCALE },
      { title: 'Seamless UX', desc: 'Deliver a smooth shopping journey.', bg: '#f3e8ff', icon: ICON_DEVICES },
      { title: 'Dedicated Support', desc: "We're here to help, always.", bg: '#e8f1fe', icon: ICON_HEADSET },
    ],
    processTitle: ['Our E-Commerce', 'Development Process'],
    processDesc: 'A streamlined process to turn your e-commerce idea into a high-performing online store.',
    steps: [
      { num: '01', title: 'Discuss', desc: 'Share your idea and requirements.', icon: STEP_DISCUSS },
      { num: '02', title: 'Plan', desc: 'Design a strategy and roadmap.', icon: STEP_PLAN },
      { num: '03', title: 'Develop', desc: 'Build your store with modern tech.', icon: STEP_CODE },
      { num: '04', title: 'Test', desc: 'Ensure quality & performance.', icon: STEP_CHECK },
      { num: '05', title: 'Launch', desc: 'Go live and start selling.', icon: STEP_LAUNCH },
    ],
    techDesc: 'We leverage modern technologies to build powerful e-commerce solutions.',
    techStack: [
      { name: 'React', icon: TECH_REACT },
      { name: 'Flutter', icon: TECH_FLUTTER },
      { name: 'Magento', icon: TECH_MAGENTO },
      { name: 'Shopify', icon: TECH_SHOPIFY },
      { name: 'Stripe', icon: TECH_STRIPE },
      { name: 'WooCommerce', icon: TECH_WOO },
      { name: 'Laravel', icon: TECH_LARAVEL },
    ],
    projectsTitle: ['Explore Our', 'E-Commerce Projects'],
    projectsDesc: 'Check out some of our successful e-commerce projects.',
    projectSlides: [
      [
        { title: 'Fashion E-Commerce Store', type: 'Shopify', accent: '#f58200', bg: '#fff4e8' },
        { title: 'Electronics Store', type: 'WooCommerce', accent: '#2563eb', bg: '#eef4ff' },
        { title: 'Home Decor Store', type: 'Magento', accent: '#059669', bg: '#e8f8f0' },
      ],
      [
        { title: 'Multi-Vendor Marketplace', type: 'React + Node.js', accent: '#7c3aed', bg: '#f3eeff' },
        { title: 'Organic Grocery Store', type: 'Custom Web Store', accent: '#10b981', bg: '#e8f8f0' },
        { title: 'B2B Wholesale Portal', type: 'Enterprise Commerce', accent: '#09264f', bg: '#eaf0f8' },
      ],
    ],
    ctaTitle: ['Ready to Launch Your', 'Online Store?'],
    ctaDesc: "Let's build a powerful e-commerce platform together.",
  },

  cloud: {
    breadcrumb: 'Cloud Services',
    heroWhite: 'Cloud',
    heroOrange: 'Services',
    heroSubtitle: 'Secure, Scalable and Reliable Cloud Solutions',
    introTitleParts: ['Scalable Cloud Solutions', 'for Your ', 'Business'],
    introDesc:
      'Leverage the power of cloud technology to scale your business, improve performance, and reduce infrastructure costs with our secure and reliable cloud services.',
    showcaseImg: '/img/services/cloud/img.png',
    featuresHeading: ['Why Choose Our ', 'Cloud Services', '?'],
    features: [
      { title: 'High Performance', desc: 'Experience unmatched speed and reliability.', bg: '#fff3e6', icon: ICON_ROCKET },
      { title: 'Top-Notch Security', desc: 'Your data is always protected.', bg: '#e7f8ef', icon: ICON_SHIELD },
      { title: 'Scalable Infra', desc: 'Grow without limits.', bg: '#e8f1fe', icon: ICON_SCALE },
      { title: 'Cost Efficiency', desc: 'Optimize costs with flexible plans.', bg: '#f3e8ff', icon: ICON_BOLT },
      { title: '24/7 Support', desc: 'Get expert help anytime.', bg: '#e8f1fe', icon: ICON_HEADSET },
    ],
    processTitle: ['Our Cloud Services', 'Development Process'],
    processDesc: 'A streamlined process to help you migrate, manage, and optimize your cloud infrastructure.',
    steps: [
      { num: '01', title: 'Consult', desc: 'Discuss your cloud needs.', icon: STEP_DISCUSS },
      { num: '02', title: 'Plan', desc: 'Design a tailored cloud strategy.', icon: STEP_PLAN },
      { num: '03', title: 'Implement', desc: 'Deploy and configure solutions.', icon: STEP_CODE },
      { num: '04', title: 'Optimize', desc: 'Enhance performance and security.', icon: STEP_CHECK },
      { num: '05', title: 'Support', desc: 'Monitor and provide support.', icon: STEP_LAUNCH },
    ],
    techDesc: 'We use industry-leading cloud technologies to deliver robust and scalable solutions.',
    techStack: [
      { name: 'AWS', icon: TECH_BADGE('AWS', '#fff4e5', '#ff9900') },
      { name: 'Microsoft Azure', icon: TECH_BADGE('Azure', '#e6f2ff', '#0078d4') },
      { name: 'Google Cloud', icon: TECH_BADGE('GCP', '#fef2f2', '#ea4335') },
      { name: 'DigitalOcean', icon: TECH_BADGE('DO', '#e6f0ff', '#0080ff') },
      { name: 'IBM Cloud', icon: TECH_BADGE('IBM', '#edf4fc', '#0f62fe') },
      { name: 'Oracle Cloud', icon: TECH_BADGE('Oracle', '#fee2e2', '#c74634') },
    ],
    projectsTitle: ['Explore Our', 'Cloud Projects'],
    projectsDesc: "Discover how we've helped businesses transform with cloud solutions.",
    projectSlides: [
      [
        { title: 'Cloud Migration Solution', type: 'Cloud Services', accent: '#0078d4', bg: '#eaf3ff' },
        { title: 'Scalable Cloud Infra', type: 'Cloud Services', accent: '#2563eb', bg: '#eef4ff' },
        { title: 'Multi-Cloud Strategy', type: 'Cloud Services', accent: '#0ea5e9', bg: '#e8f6ff' },
      ],
      [
        { title: 'CI/CD Auto-Scaling', type: 'DevOps & AWS', accent: '#ff9900', bg: '#fff4e5' },
        { title: 'Disaster Recovery Setup', type: 'Cloud Security', accent: '#10b981', bg: '#e8f8f0' },
        { title: 'Kubernetes Cluster', type: 'Container Orchestration', accent: '#09264f', bg: '#eaf0f8' },
      ],
    ],
    ctaTitle: ['Ready to Move to the', 'Cloud?'],
    ctaDesc: "Let's build a secure, scalable, and cost-effective cloud solution together.",
  },

  'it-support': {
    breadcrumb: 'IT Support & Maintenance',
    heroWhite: 'IT Support &',
    heroOrange: 'Maintenance',
    heroSubtitle: 'Keep Your Business Running Smoothly, Always',
    introTitleParts: ['Reliable IT Support &', 'Maintenance', ' Services'],
    introDesc:
      'Get expert IT support and maintenance to keep your systems secure, resolve issues quickly, and ensure uninterrupted business operations.',
    showcaseImg: '/img/services/itsupport/img.png',
    featuresHeading: ['Why Choose Our ', 'IT Support & Maintenance', ' Services?'],
    features: [
      { title: 'Fast Resolution', desc: 'Minimize downtime with quick support.', bg: '#fff3e6', icon: ICON_BOLT },
      { title: 'Proactive Monitor', desc: 'Detect and fix issues early.', bg: '#e7f8ef', icon: ICON_SHIELD },
      { title: 'Enhanced Security', desc: 'Keep your data and systems safe.', bg: '#e8f1fe', icon: ICON_SCALE },
      { title: 'Expert Support', desc: 'Get help from certified pros.', bg: '#f3e8ff', icon: ICON_HEADSET },
      { title: 'Cost-Effective', desc: 'Reduce IT costs with smart care.', bg: '#e8f1fe', icon: ICON_DEVICES },
    ],
    processTitle: ['Our IT Support &', 'Maintenance Process'],
    processDesc: 'A streamlined support process to keep your business operations seamless.',
    steps: [
      { num: '01', title: 'Monitor', desc: 'Track your systems 24/7.', icon: STEP_DISCUSS },
      { num: '02', title: 'Diagnose', desc: 'Identify and analyze issues.', icon: STEP_SEARCH },
      { num: '03', title: 'Resolve', desc: 'Fix issues quickly and cleanly.', icon: STEP_GEAR },
      { num: '04', title: 'Optimize', desc: 'Improve performance & security.', icon: STEP_CHECK },
      { num: '05', title: 'Support', desc: 'Provide ongoing assistance.', icon: STEP_LAUNCH },
    ],
    techDesc: 'We use industry-leading tools and technologies to deliver robust IT support.',
    techStack: [
      { name: 'Windows Server', icon: TECH_BADGE('Win', '#e6f2ff', '#0078d4') },
      { name: 'Linux', icon: TECH_BADGE('Linux', '#fff7e6', '#d97706') },
      { name: 'Microsoft 365', icon: TECH_BADGE('M365', '#fef2f2', '#d83b01') },
      { name: 'Cisco', icon: TECH_BADGE('Cisco', '#e8f6ff', '#049fd9') },
      { name: 'HP Enterprise', icon: TECH_BADGE('HP', '#eaf3ff', '#0096d6') },
      { name: 'VMware', icon: TECH_BADGE('VMware', '#f1f5f9', '#334155') },
    ],
    projectsTitle: ['Explore Our', 'IT Support Projects'],
    projectsDesc: "Discover how we've helped businesses with reliable IT support and maintenance.",
    projectSlides: [
      [
        { title: 'Network Security Support', type: 'Enterprise Solutions', accent: '#2563eb', bg: '#eef4ff' },
        { title: 'Server Maintenance', type: 'IT Infrastructure', accent: '#09264f', bg: '#eaf0f8' },
        { title: '24/7 IT Helpdesk', type: 'Business Support', accent: '#0ea5e9', bg: '#e8f6ff' },
      ],
      [
        { title: 'Zero-Downtime Patching', type: 'Managed IT', accent: '#10b981', bg: '#e8f8f0' },
        { title: 'Cloud Backup Automation', type: 'Data Continuity', accent: '#f58200', bg: '#fff4e8' },
        { title: 'Endpoint Protection', type: 'Cybersecurity', accent: '#6366f1', bg: '#eef0ff' },
      ],
    ],
    ctaTitle: ['Need IT Support?', "We're Here to Help!"],
    ctaDesc: 'Get in touch with our support team for fast and reliable assistance.',
  },

  'ui-ux': {
    breadcrumb: 'UI/UX Design',
    heroWhite: 'UI/UX',
    heroOrange: 'Design',
    heroSubtitle: 'Create Intuitive, Engaging and User-Centric Experiences',
    introTitleParts: ['Design Better Experiences', 'with Our ', 'UI/UX Design', ' Services'],
    introDesc:
      'We craft user-centric designs that are intuitive, engaging and visually stunning. Our UI/UX design services help you deliver seamless digital experiences.',
    showcaseImg: '/img/services/uiux/img.png',
    featuresHeading: ['Why Choose Our ', 'UI/UX Design', ' Services?'],
    features: [
      { title: 'User-Centric', desc: 'Designs that your users love and trust.', bg: '#fff3e6', icon: ICON_BRUSH },
      { title: 'Modern & Responsive', desc: 'Stunning designs for all devices.', bg: '#e7f8ef', icon: ICON_SHIELD },
      { title: 'Enhanced Usability', desc: 'Simple and intuitive interfaces.', bg: '#e8f1fe', icon: ICON_DEVICES },
      { title: 'Higher Engagement', desc: 'Turn visitors into loyal customers.', bg: '#e8f1fe', icon: ICON_SCALE },
      { title: 'Dedicated Support', desc: 'Ongoing support for your design needs.', bg: '#e8f1fe', icon: ICON_HEADSET },
    ],
    processTitle: ['Our UI/UX Design', 'Process'],
    processDesc: 'A structured approach to deliver designs that align with your goals.',
    steps: [
      { num: '01', title: 'Research', desc: 'Understand your users and goals.', icon: STEP_SEARCH },
      { num: '02', title: 'Design', desc: 'Create intuitive and modern UI.', icon: STEP_PLAN },
      { num: '03', title: 'Prototype', desc: 'Build interactive prototypes.', icon: STEP_CODE },
      { num: '04', title: 'Test', desc: 'Validate with real users.', icon: STEP_CHECK },
      { num: '05', title: 'Deliver', desc: 'Launch the final design.', icon: STEP_LAUNCH },
    ],
    techDesc: 'We work with modern technologies to create stunning and scalable designs.',
    techStack: [
      { name: 'Figma', icon: TECH_BADGE('Figma', '#f5f3ff', '#7c3aed') },
      { name: 'Adobe XD', icon: TECH_BADGE('Xd', '#fdf2f8', '#db2777') },
      { name: 'Sketch', icon: TECH_BADGE('Sketch', '#fffbeb', '#f59e0b') },
      { name: 'Photoshop', icon: TECH_BADGE('Ps', '#eff6ff', '#1d4ed8') },
      { name: 'Illustrator', icon: TECH_BADGE('Ai', '#fff7ed', '#ea580c') },
      { name: 'InVision', icon: TECH_BADGE('in', '#fef2f2', '#e11d48') },
      { name: 'Miro', icon: TECH_BADGE('Miro', '#fefce8', '#ca8a04') },
    ],
    projectsTitle: ['Explore Our', 'UI/UX Design Projects'],
    projectsDesc: 'Check out some of our innovative UI/UX design projects.',
    projectSlides: [
      [
        { title: 'SaaS Dashboard Design', type: 'Web Application', accent: '#2563eb', bg: '#eef4ff' },
        { title: 'Fitness App UI/UX', type: 'Mobile Application', accent: '#10b981', bg: '#e8f8f0' },
        { title: 'E-commerce UI Design', type: 'Web Application', accent: '#ff7900', bg: '#fff4e8' },
      ],
      [
        { title: 'FinTech Mobile Design', type: 'Design System', accent: '#6366f1', bg: '#eef0ff' },
        { title: 'Healthcare Portal UX', type: 'Web Interface', accent: '#0ea5e9', bg: '#e8f6ff' },
        { title: 'Brand & Design Kit', type: 'UI Components', accent: '#09264f', bg: '#eaf0f8' },
      ],
    ],
    ctaTitle: ["Let's Build Something", 'Great Together!'],
    ctaDesc: "Have a project in mind? Get in touch with our team and let's bring your ideas to life.",
  },
};

export const SERVICE_ALIASES = {
  'e-commerce-solutions': 'e-commerce',
  'cloud-services': 'cloud',
  'ui-ux-design': 'ui-ux',
};
