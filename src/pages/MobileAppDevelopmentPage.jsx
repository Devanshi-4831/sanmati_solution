import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './MobileAppDevelopmentPage.css';

const FEATURES = [
  {
    title: 'High Performance',
    desc: 'Smooth 60fps native & cross-platform speed.',
    bg: '#fff3e6',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14.5 3.5c3.5 0 5.5 2 5.5 5.5 0 4.8-4.8 8.8-8.8 10L6 13.8c1.2-4 5.2-10.3 8.5-10.3z"
          fill="#ff7900"
        />
        <circle cx="14.5" cy="9.5" r="1.7" fill="#ffffff" />
        <path d="M7 16l-3 4 4-3" stroke="#ff7900" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Top-Notch Security',
    desc: 'Keep your app data and users safe.',
    bg: '#e7f8ef',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z"
          fill="#10b981"
        />
        <path
          d="M9 12l2 2 4-4"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Cross-Platform',
    desc: 'Runs seamlessly on Android & iOS.',
    bg: '#e8f1fe',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="11" height="16" rx="2" stroke="#0c72d8" strokeWidth="2" />
        <rect x="11" y="8" width="9" height="12" rx="2" fill="#e8f1fe" stroke="#0c72d8" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: 'Scalable Solutions',
    desc: 'Grow without limits as users scale.',
    bg: '#e8f1fe',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="9" y="4" width="6" height="5" rx="1" fill="#0c72d8" />
        <rect x="4" y="14" width="6" height="5" rx="1" fill="#3b82f6" />
        <rect x="14" y="14" width="6" height="5" rx="1" fill="#3b82f6" />
        <path d="M12 9v2.5M7 14v-2.5h10V14" stroke="#0c72d8" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Support',
    desc: "We're here whenever you need us.",
    bg: '#e8f1fe',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 13v-1a7 7 0 0 1 14 0v1" stroke="#0c72d8" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="3" y="12" width="4" height="6" rx="2" fill="#0c72d8" />
        <rect x="17" y="12" width="4" height="6" rx="2" fill="#0c72d8" />
        <path d="M19 18c0 2-2 3-5 3" stroke="#0c72d8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discuss',
    desc: 'Share your app idea and goals.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-3.5 3v-3H6a2 2 0 0 1-2-2V6z" fill="#09264f" />
        <path d="M17 9h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1v2l-2.5-2h-2" stroke="#09264f" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Plan',
    desc: 'Design UX flows and roadmap.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3v1.5M5.6 5.6l1.1 1.1M18.4 5.6l-1.1 1.1M3 12h1.5M19.5 12H21" stroke="#09264f" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8.5 13.8a4.5 4.5 0 1 1 7 0c-.8.9-1.2 1.7-1.3 2.7H9.8c-.1-1-.5-1.8-1.3-2.7z" stroke="#09264f" strokeWidth="1.9" />
        <path d="M10 19h4" stroke="#09264f" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Develop',
    desc: 'Build with native & Flutter tools.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8.5 8.5L4.5 12l4 3.5M15.5 8.5l4 3.5-4 3.5M13.2 7l-2.4 10" stroke="#09264f" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Test',
    desc: 'Ensure quality & device speed.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="#10b981" />
        <path d="M8.5 12l2.4 2.4 4.6-4.8" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'Launch',
    desc: 'Publish to App Store & Play Store.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14.5 4.5c3.5 0 5 1.5 5 5 0 4.5-4.5 8-8 9l-4.5-4.5c1-3.5 4.5-9.5 7.5-9.5z" fill="#09264f" />
        <circle cx="14.5" cy="9.5" r="1.5" fill="#ffffff" />
      </svg>
    ),
  },
];

const TECH_STACK = [
  {
    name: 'React Native',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="2.8" fill="#00d1f7" />
        <ellipse cx="18" cy="18" rx="14" ry="5.5" stroke="#00d1f7" strokeWidth="1.7" />
        <ellipse cx="18" cy="18" rx="14" ry="5.5" transform="rotate(60 18 18)" stroke="#00d1f7" strokeWidth="1.7" />
        <ellipse cx="18" cy="18" rx="14" ry="5.5" transform="rotate(120 18 18)" stroke="#00d1f7" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    name: 'Flutter',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M20 5L8 17l4 4L28 5h-8z" fill="#47c5fb" />
        <path d="M20 19l-6 6 4 4 10-10h-8z" fill="#00569e" />
        <path d="M14 25l4-4 4 4-4 4-4-4z" fill="#00b5f8" />
      </svg>
    ),
  },
  {
    name: 'Swift',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="5" y="5" width="26" height="26" rx="7" fill="#f05138" />
        <path d="M25 22c-3.5 3-9.5 2-13.5-2.5 2.8 1.4 5.5 1.3 7.2 0-3.2-2.2-5.5-5.6-6-8.8 2.4 2.3 5 4 7.5 4.8-1-2.5-2.5-4.7-4-6.3 4.5 2.7 7.8 6.8 8.8 12.8z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    name: 'Kotlin',
    icon: (
      <svg width="50" height="50" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M6 6h24L18 18 30 30H6V6z" fill="#7f52ff" />
        <path d="M6 6h12L6 18V6z" fill="#0095d5" />
        <path d="M6 30l12-12 12 12H6z" fill="#e24462" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 4l11.5 6.6v13.2L18 30.4 6.5 23.8V10.6L18 4z" fill="#62a846" fillOpacity="0.16" stroke="#539e43" strokeWidth="2.1" />
        <text x="18" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#43853d">JS</text>
      </svg>
    ),
  },
  {
    name: 'Firebase',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M9 26l4-18 5 9-9 9z" fill="#ffa000" />
        <path d="M9 26l14-14 4 14-9 5-9-5z" fill="#ffca28" />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 4c3.6 4.8 6.5 9.2 6.5 14.5 0 4.6-2.4 8-6.5 11.2-4.1-3.2-6.5-6.6-6.5-11.2C11.5 13.2 14.4 8.8 18 4z" fill="#499d4a" />
      </svg>
    ),
  },
  {
    name: 'Android',
    icon: (
      <svg width="54" height="54" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M11 16h14v10a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V16z" fill="#3ddc84" />
        <path d="M11 14a7 7 0 0 1 14 0H11z" fill="#3ddc84" />
        <circle cx="15" cy="11.5" r="1" fill="#ffffff" />
        <circle cx="21" cy="11.5" r="1" fill="#ffffff" />
      </svg>
    ),
  },
];

const PROJECT_SLIDES = [
  [
    { title: 'E-Commerce Mobile App', type: 'Android & iOS App', accent: '#3b82f6', bg: '#e8f1ff' },
    { title: 'Fitness & Health Tracker', type: 'Flutter Application', accent: '#10b981', bg: '#e8f8f0' },
    { title: 'On-Demand Delivery App', type: 'React Native App', accent: '#f58200', bg: '#fff3e6' },
  ],
  [
    { title: 'FinTech Wallet App', type: 'Native iOS & Android', accent: '#6366f1', bg: '#eef0ff' },
    { title: 'Booking & Travel App', type: 'Cross-Platform App', accent: '#0ea5e9', bg: '#e6f6ff' },
    { title: 'Enterprise CRM Mobile', type: 'Business App', accent: '#09264f', bg: '#eaf0f8' },
  ],
];

const MobileAppDevelopmentPage = () => {
  const [projSlide, setProjSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentProjects = PROJECT_SLIDES[projSlide];

  return (
    <div className="mad-root">
      <Navbar />

      {/* Hero */}
      <section
        className="mad-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 28, 62, 0.90) 0%, rgba(7, 34, 72, 0.60) 52%, rgba(10, 42, 86, 0.16) 100%), url('/img/bg.png')`,
        }}
      >
        <svg className="mad-hero-decor" viewBox="0 0 1440 196" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="1440,120 1370,196 1440,196" fill="#ff7900" />
        </svg>

        <div className="mad-container mad-hero-content">
          <div className="mad-crumb">
            <Link to="/">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9.5z" fill="#ffffff" />
              </svg>
              Home
            </Link>
            <span>&rsaquo;</span>
            <Link to="/services">Services</Link>
            <span>&rsaquo;</span>
            <span>Mobile App Development</span>
          </div>

          <h1>
            Mobile App <span>Development</span>
          </h1>
          <p>Turn Your Ideas into Powerful Mobile Applications</p>
          <div className="mad-hero-rule" />
        </div>
      </section>

      {/* Main Content */}
      <main className="mad-main-bg">
        <svg className="mad-bg-svg" viewBox="0 0 1440 1600" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="madTopGlow" cx="76%" cy="14%" r="28%">
              <stop offset="0%" stopColor="#d7e8ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="madMidPeach" cx="6%" cy="28%" r="18%">
              <stop offset="0%" stopColor="#ffd7b0" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="madLowerBlue" cx="85%" cy="74%" r="28%">
              <stop offset="0%" stopColor="#dcebff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="1600" fill="url(#madTopGlow)" />
          <rect width="1440" height="1600" fill="url(#madMidPeach)" />
          <rect width="1440" height="1600" fill="url(#madLowerBlue)" />
        </svg>

        {/* Intro Showcase */}
        <section className="mad-intro">
          <div className="mad-container mad-intro-grid">
            <div>
              <span className="mad-pill">
                <i />
                Our Service
              </span>
              <h2>
                Build, Innovate &amp; Grow
                <br />
                with Our <span className="mad-orange-txt">Mobile App</span>
                <br />
                <span className="mad-orange-txt">Development</span> Services
              </h2>
              <p>
                We create modern, responsive and high-performing Android and iOS mobile applications
                that help your business stand out, engage more users and achieve your goals.
              </p>

              <div className="mad-intro-actions">
                <Link to="/contact" className="mad-btn-orange">
                  Get Started &rarr;
                </Link>
                <Link to="/contact" className="mad-btn-outline">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5v-8z"
                      fill="#09264f"
                    />
                  </svg>
                  Let&apos;s Talk
                </Link>
              </div>
            </div>

            <div className="mad-showcase-wrap">
              <img
                src="/img/services/Mobile App Development Showcase.png"
                alt="Android and iOS Mobile App Development Showcase"
              />
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="mad-features">
          <div className="mad-container">
            <div className="mad-eyebrow-line centered">Key Features</div>
            <h2 className="mad-section-title">
              Why Choose Our <span className="mad-orange-txt">Mobile App Development</span> Services?
            </h2>

            <div className="mad-feat-grid">
              {FEATURES.map((feat) => (
                <article className="mad-feat-card" key={feat.title}>
                  <div className="mad-feat-ico" style={{ background: feat.bg }}>
                    {feat.icon}
                  </div>
                  <h3>{feat.title}</h3>
                  <p>{feat.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="mad-process">
          <div className="mad-container mad-process-grid">
            <div className="mad-process-intro">
              <div className="mad-eyebrow-line">Our Process</div>
              <h2>
                Our Mobile App
                <br />
                Development Process
              </h2>
              <p>
                A smooth and transparent process to turn your ideas into a successful mobile product.
              </p>
              <Link to="/contact" className="mad-btn-orange">
                Learn More &rarr;
              </Link>
            </div>

            <div className="mad-steps">
              {PROCESS_STEPS.map((step) => (
                <div className="mad-step" key={step.num}>
                  <div className="mad-step-circle-wrap">
                    <div className="mad-step-circle">{step.icon}</div>
                    <span className="mad-step-num">{step.num}</span>
                  </div>
                  <h4>{step.title}</h4>
                  <small>{step.desc}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Recent Projects */}
        <section className="mad-projects">
          <div className="mad-container mad-projects-grid">
            <div className="mad-projects-intro">
              <div className="mad-eyebrow-line">Our Work</div>
              <h2>
                Explore Our
                <br />
                Recent Projects
              </h2>
              <p>Check out some of our successful mobile app development projects.</p>
              <Link to="/services" className="mad-btn-dark">
                View All Projects &rarr;
              </Link>
            </div>

            <div>
              <div className="mad-slider-wrap">
                <button
                  type="button"
                  className="mad-slider-arrow"
                  aria-label="Previous projects"
                  onClick={() =>
                    setProjSlide((prev) => (prev - 1 + PROJECT_SLIDES.length) % PROJECT_SLIDES.length)
                  }
                >
                  &lsaquo;
                </button>

                <div className="mad-proj-cards">
                  {currentProjects.map((proj) => (
                    <article className="mad-proj-card" key={proj.title}>
                      <div className="mad-proj-thumb" style={{ background: proj.bg }}>
                        <svg viewBox="0 0 260 132" width="100%" height="100%" aria-hidden="true">
                          <rect x="64" y="14" width="60" height="106" rx="10" fill="#0f172a" />
                          <rect x="68" y="20" width="52" height="94" rx="6" fill="#ffffff" />
                          <rect x="73" y="26" width="42" height="26" rx="4" fill={proj.accent} opacity="0.2" />
                          <rect x="73" y="58" width="42" height="8" rx="3" fill={proj.accent} />
                          <rect x="73" y="72" width="30" height="6" rx="2" fill="#cbd5e1" />
                          <rect x="73" y="84" width="42" height="20" rx="4" fill="#f1f5f9" />

                          <rect x="134" y="22" width="60" height="98" rx="10" fill="#0f172a" />
                          <rect x="138" y="28" width="52" height="86" rx="6" fill="#ffffff" />
                          <circle cx="164" cy="52" r="14" fill={proj.accent} opacity="0.22" />
                          <rect x="144" y="72" width="40" height="7" rx="3" fill="#09264f" />
                          <rect x="144" y="85" width="40" height="18" rx="4" fill={proj.accent} />
                        </svg>
                      </div>
                      <div className="mad-proj-meta">
                        <h4>{proj.title}</h4>
                        <span>{proj.type}</span>
                      </div>
                    </article>
                  ))}
                </div>

                <button
                  type="button"
                  className="mad-slider-arrow"
                  aria-label="Next projects"
                  onClick={() => setProjSlide((prev) => (prev + 1) % PROJECT_SLIDES.length)}
                >
                  &rsaquo;
                </button>
              </div>

              <div className="mad-dots">
                {PROJECT_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Project slide ${idx + 1}`}
                    className={`mad-dot${projSlide === idx ? ' active' : ''}`}
                    onClick={() => setProjSlide(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Technology Stack + Let's Build Something Great Together! */}
        <section className="mad-bottom-pair">
          <div className="mad-container mad-bottom-pair-grid">
            <div className="mad-tech-card">
              <h2>
                Our <span className="mad-orange-txt">Technology</span> Stack
              </h2>
              <p>We work with modern technologies to build future-ready solutions.</p>
              <div className="mad-tech-row">
                {TECH_STACK.slice(0, 7).map((tech) => (
                  <div
                    className="mad-tech-tile"
                    key={tech.name}
                    title={tech.name}
                    aria-label={tech.name}
                  >
                    {tech.icon}
                  </div>
                ))}
              </div>
            </div>

            <div className="mad-cta-card">
              <div>
                <h3>
                  Let&apos;s Build Something
                  <br />
                  Great Together!
                </h3>
                <p>
                  Have a project in mind? Get in touch with our team and let&apos;s bring your ideas
                  to life.
                </p>
              </div>
              <div>
                <Link to="/contact" className="mad-btn-orange">
                  Contact Us &rarr;
                </Link>
              </div>
              <svg className="mad-cta-plane" viewBox="0 0 115 155" fill="none" aria-hidden="true">
                <defs>
                  <mask id="madCtaTrailMask">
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
                  id="madCtaPlanePath"
                  d="M4 142C14 137 32 128 48 112C68 92 64 58 44 62C22 66 32 94 56 80C78 66 68 38 94 18"
                  stroke="#6ea8fe"
                  strokeOpacity="0.55"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  mask="url(#madCtaTrailMask)"
                />
                <g className="mad-cta-plane-cycle">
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
                    <mpath href="#madCtaPlanePath" />
                  </animateMotion>
                </g>
              </svg>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MobileAppDevelopmentPage;
