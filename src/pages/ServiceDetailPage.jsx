import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SERVICE_ALIASES, SERVICE_DETAILS } from './serviceDetailsData';
import { useSiteData } from '../context/SiteDataContext';
import './MobileAppDevelopmentPage.css';

const ALL_TECH_ICONS = Object.values(SERVICE_DETAILS).reduce((acc, item) => {
  (item.techStack || []).forEach((t) => {
    if (!acc[t.name.toLowerCase()]) acc[t.name.toLowerCase()] = t.icon;
  });
  return acc;
}, {});

const DEFAULT_PROCESS_STEPS = SERVICE_DETAILS['web-development'].steps;
const DEFAULT_FEATURE_PRESETS = SERVICE_DETAILS['web-development'].features;

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const { services } = useSiteData();
  const resolvedKey = SERVICE_ALIASES[serviceId] || serviceId || 'web-development';

  const dbService = services.find(
    (s) =>
      s.slug === resolvedKey ||
      s.slug === serviceId ||
      s.link === `/services/${serviceId}` ||
      s.link === `/${serviceId}`
  );
  const dbDetail = dbService?.detail || {};
  const preset = SERVICE_DETAILS[resolvedKey];
  const isCustomService = !preset;

  const customTitle = dbService?.title || serviceId || 'Service';
  const titleWords = customTitle.trim().split(/\s+/);
  const customHeroWhite = titleWords.length > 1 ? titleWords.slice(0, -1).join(' ') : customTitle;
  const customHeroOrange = titleWords.length > 1 ? titleWords[titleWords.length - 1] : '';

  const baseData = preset || {
    breadcrumb: customTitle,
    heroWhite: customHeroWhite,
    heroOrange: customHeroOrange,
    heroSubtitle: dbService?.shortDesc || '',
    introTitleParts: [customTitle, '', '', ''],
    introDesc: dbService?.description || '',
    showcaseImg: '',
    featuresHeading: ['Why Choose Our ', customTitle, ' Services?'],
    features: [],
    processTitle: [`Our ${customTitle}`, 'Process'],
    processDesc: 'A smooth and transparent process to turn your ideas into a successful digital solution.',
    steps: DEFAULT_PROCESS_STEPS,
    projectsTitle: ['Explore Our', 'Recent Projects'],
    projectsDesc: `Check out some of our ${customTitle.toLowerCase()} projects.`,
    projectSlides: [],
    techDesc: 'We work with modern technologies to build future-ready solutions.',
    techStack: [],
    ctaTitle: ["Let's Build Something", 'Great Together!'],
    ctaDesc:
      "Have a project in mind? Get in touch with our team and let's bring your ideas to life.",
  };

  const projectSlides = React.useMemo(() => {
    if (Array.isArray(dbDetail.projects) && dbDetail.projects.length > 0) {
      const slides = [];
      for (let i = 0; i < dbDetail.projects.length; i += 3) {
        slides.push(dbDetail.projects.slice(i, i + 3));
      }
      return slides;
    }
    return baseData.projectSlides;
  }, [dbDetail.projects, baseData.projectSlides]);

  const techStack = React.useMemo(() => {
    if (Array.isArray(dbDetail.techStack) && dbDetail.techStack.length > 0) {
      return dbDetail.techStack.slice(0, 7).map((t) => ({
        name: t.name,
        icon: t.imageUrl ? (
          <img
            src={t.imageUrl}
            alt={t.name}
            style={{ width: 46, height: 46, objectFit: 'contain', display: 'block' }}
          />
        ) : (
          ALL_TECH_ICONS[t.name.toLowerCase()] || (
            <span style={{ fontWeight: 800, fontSize: 13, color: '#09264f' }}>{t.name}</span>
          )
        ),
      }));
    }
    return baseData.techStack;
  }, [dbDetail.techStack, baseData.techStack]);

  const features = React.useMemo(() => {
    if (Array.isArray(dbDetail.features) && dbDetail.features.length > 0) {
      return dbDetail.features.slice(0, 5).map((f, i) => ({
        ...(baseData.features[i % Math.max(1, baseData.features.length)] ||
          DEFAULT_FEATURE_PRESETS[i % DEFAULT_FEATURE_PRESETS.length]),
        title: f.title,
        desc: f.desc,
      }));
    }
    return baseData.features;
  }, [dbDetail.features, baseData.features]);

  const data = {
    ...baseData,
    heroSubtitle: dbDetail.heroSubtitle || baseData.heroSubtitle,
    introTitle: dbDetail.introTitle || '',
    introDesc: dbDetail.introDesc || baseData.introDesc,
    showcaseImg: dbDetail.showcaseImg || baseData.showcaseImg,
    features,
    projectsDesc: dbDetail.projectsDesc || baseData.projectsDesc,
    projectSlides,
    techDesc: dbDetail.techDesc || baseData.techDesc,
    techStack,
    ctaDesc: dbDetail.ctaDesc || baseData.ctaDesc,
  };

  const [slideState, setSlideState] = useState({ key: resolvedKey, index: 0 });
  const projSlide = slideState.key === resolvedKey ? slideState.index : 0;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [resolvedKey]);

  const setProjSlide = (updater) => {
    setSlideState((prev) => {
      const current = prev.key === resolvedKey ? prev.index : 0;
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { key: resolvedKey, index: next };
    });
  };

  const currentProjects =
    data.projectSlides.length > 0
      ? data.projectSlides[projSlide % data.projectSlides.length]
      : [];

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
            <span>{data.breadcrumb}</span>
          </div>

          <h1>
            {data.heroWhite} <span>{data.heroOrange}</span>
          </h1>
          <p>{data.heroSubtitle}</p>
          <div className="mad-hero-rule" />
        </div>
      </section>

      {/* Main Content */}
      <main className="mad-main-bg">
        <svg className="mad-bg-svg" viewBox="0 0 1440 1600" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="sdTopGlow" cx="76%" cy="14%" r="28%">
              <stop offset="0%" stopColor="#d7e8ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sdMidPeach" cx="6%" cy="28%" r="18%">
              <stop offset="0%" stopColor="#ffd7b0" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sdLowerBlue" cx="85%" cy="74%" r="28%">
              <stop offset="0%" stopColor="#dcebff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="1600" fill="url(#sdTopGlow)" />
          <rect width="1440" height="1600" fill="url(#sdMidPeach)" />
          <rect width="1440" height="1600" fill="url(#sdLowerBlue)" />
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
                {isCustomService && data.introTitle ? (
                  data.introTitle
                ) : (
                  <>
                    {data.introTitleParts[0]}
                    <br />
                    {data.introTitleParts[1]}
                    <span className="mad-orange-txt">{data.introTitleParts[2]}</span>
                    {data.introTitleParts[3] || ''}
                  </>
                )}
              </h2>
              <p>{data.introDesc}</p>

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

            {data.showcaseImg && (
              <div className="mad-showcase-wrap">
                <img src={data.showcaseImg} alt={data.breadcrumb} />
              </div>
            )}
          </div>
        </section>

        {/* Key Features */}
        {data.features.length > 0 && (
          <section className="mad-features">
            <div className="mad-container">
              <div className="mad-eyebrow-line centered">Key Features</div>
              <h2 className="mad-section-title">
                {data.featuresHeading[0]}
                <span className="mad-orange-txt">{data.featuresHeading[1]}</span>
                {data.featuresHeading[2]}
              </h2>

              <div className="mad-feat-grid">
                {data.features.map((feat) => (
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
        )}

        {/* Our Process */}
        <section className="mad-process">
          <div className="mad-container mad-process-grid">
            <div className="mad-process-intro">
              <div className="mad-eyebrow-line">Our Process</div>
              <h2>
                {data.processTitle[0]}
                <br />
                {data.processTitle[1]}
              </h2>
              <p>{data.processDesc}</p>
              <Link to="/contact" className="mad-btn-orange">
                Learn More &rarr;
              </Link>
            </div>

            <div className="mad-steps">
              {data.steps.map((step) => (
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
        {data.projectSlides.length > 0 && (
          <section className="mad-projects">
          <div className="mad-container mad-projects-grid">
            <div className="mad-projects-intro">
              <div className="mad-eyebrow-line">Our Work</div>
              <h2>
                {data.projectsTitle[0]}
                <br />
                {data.projectsTitle[1]}
              </h2>
              <p>{data.projectsDesc}</p>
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
                    setProjSlide(
                      (prev) => (prev - 1 + data.projectSlides.length) % data.projectSlides.length
                    )
                  }
                >
                  &lsaquo;
                </button>

                <div className="mad-proj-cards">
                  {currentProjects.map((proj) => (
                    <article className="mad-proj-card" key={proj.title}>
                      <div className="mad-proj-thumb" style={{ background: proj.bg || '#eef4ff' }}>
                        {proj.imageUrl ? (
                          <img
                            src={proj.imageUrl}
                            alt={proj.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        ) : (
                          <svg viewBox="0 0 260 132" width="100%" height="100%" aria-hidden="true">
                            <rect x="26" y="16" width="208" height="102" rx="10" fill="#0f172a" />
                            <rect x="32" y="22" width="196" height="90" rx="5" fill="#ffffff" />
                            <rect x="42" y="30" width="60" height="8" rx="3" fill={proj.accent || '#2563eb'} />
                            <rect x="42" y="46" width="176" height="24" rx="4" fill={proj.accent || '#2563eb'} opacity="0.16" />
                            <rect x="42" y="78" width="52" height="24" rx="4" fill="#f1f5f9" />
                            <rect x="102" y="78" width="52" height="24" rx="4" fill="#f1f5f9" />
                            <rect x="162" y="78" width="56" height="24" rx="4" fill={proj.accent || '#2563eb'} opacity="0.24" />
                          </svg>
                        )}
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
                  onClick={() => setProjSlide((prev) => (prev + 1) % data.projectSlides.length)}
                >
                  &rsaquo;
                </button>
              </div>

              <div className="mad-dots">
                {data.projectSlides.map((_, idx) => (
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
        )}

        {/* Our Technology Stack + CTA */}
        <section className="mad-bottom-pair">
          <div className="mad-container mad-bottom-pair-grid">
            <div className="mad-tech-card">
              <h2>
                Our <span className="mad-orange-txt">Technology</span> Stack
              </h2>
              <p>{data.techDesc}</p>
              {data.techStack.length > 0 && (
                <div
                  className="mad-tech-row"
                  style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}
                >
                  {data.techStack.map((tech) => (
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
              )}
            </div>

            <div className="mad-cta-card">
              <div>
                <h3>
                  {data.ctaTitle[0]}
                  <br />
                  {data.ctaTitle[1]}
                </h3>
                <p>{data.ctaDesc}</p>
              </div>
              <div>
                <Link to="/contact" className="mad-btn-orange">
                  Contact Us &rarr;
                </Link>
              </div>
              <svg className="mad-cta-plane" viewBox="0 0 115 155" fill="none" aria-hidden="true">
                <defs>
                  <mask id="sdCtaTrailMask">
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
                  id="sdCtaPlanePath"
                  d="M4 142C14 137 32 128 48 112C68 92 64 58 44 62C22 66 32 94 56 80C78 66 68 38 94 18"
                  stroke="#6ea8fe"
                  strokeOpacity="0.55"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                  mask="url(#sdCtaTrailMask)"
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
                    <mpath href="#sdCtaPlanePath" />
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

export default ServiceDetailPage;
