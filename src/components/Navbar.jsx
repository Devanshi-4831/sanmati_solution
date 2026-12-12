import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import './Navbar.css';

const SERVICE_LINKS = [
  { title: 'Web Development', path: '/services/web-development' },
  { title: 'Mobile App Development', path: '/mobileappdevelopment' },
  { title: 'E-commerce Solutions', path: '/services/e-commerce' },
  { title: 'Cloud Services', path: '/services/cloud' },
  { title: 'IT Support & Maintenance', path: '/services/it-support' },
  { title: 'UI/UX Design', path: '/services/ui-ux' },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const { services } = useSiteData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const navServiceLinks =
    services.length > 0
      ? services.map((svc) => ({ title: svc.title, path: svc.link }))
      : SERVICE_LINKS;

  const isServicesActive =
    pathname.startsWith('/services') || pathname === '/mobileappdevelopment';
  const isAboutActive = pathname === '/about';
  const isContactActive = pathname === '/contact';
  const isHomeActive = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  return (
    <header className={`sn-navbar${isScrolled ? ' scrolled' : ''}`}>
      <div className="sn-nav-container">
        <Link to="/" className="sn-brand" aria-label="Sanmati Solution Home">
          <img src="/img/logo-BgRemove.jpeg" alt="Sanmati Solution" />
        </Link>

        <nav className="sn-nav" aria-label="Main navigation">
          <Link to="/" className={`sn-nav-link${isHomeActive ? ' active' : ''}`}>
            Home
          </Link>

          <div
            className={`sn-dropdown-wrap${servicesOpen ? ' open' : ''}`}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services"
              className={`sn-nav-link${isServicesActive ? ' active' : ''}`}
              onClick={() => setServicesOpen((prev) => !prev)}
            >
              Services
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2.5 4.5L6 8L9.5 4.5"
                  stroke="#082653"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            {servicesOpen && (
              <div className="sn-dropdown-menu">
                <Link
                  to="/services"
                  className={`sn-dropdown-item sn-dropdown-all${pathname === '/services' ? ' active' : ''}`}
                  onClick={() => setServicesOpen(false)}
                >
                  All Services
                </Link>
                {navServiceLinks.map((svc) => (
                  <Link
                    key={svc.path}
                    to={svc.path}
                    className={`sn-dropdown-item${pathname === svc.path ? ' active' : ''}`}
                    onClick={() => setServicesOpen(false)}
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/about" className={`sn-nav-link${isAboutActive ? ' active' : ''}`}>
            About
          </Link>

          <Link to="/contact" className={`sn-nav-link${isContactActive ? ' active' : ''}`}>
            Contact
          </Link>
        </nav>

        <Link to="/contact" className="sn-nav-cta sn-nav-cta-desktop">
          Get In Touch
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8H13M9 4L13 8L9 12"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <button
          type="button"
          className="sn-mobile-toggle"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            {mobileMenuOpen ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="#06295a"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="#06295a"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="sn-mobile-menu">
          <Link
            to="/"
            className={`sn-nav-link${isHomeActive ? ' active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>

          <div className="sn-mobile-services">
            <button
              type="button"
              className={`sn-mobile-services-btn${isServicesActive ? ' active' : ''}${mobileServicesOpen ? ' open' : ''}`}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
            >
              <span>Services</span>
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2.5 4.5L6 8L9.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {mobileServicesOpen && (
              <div className="sn-mobile-submenu">
                <Link
                  to="/services"
                  className={`sn-mobile-subitem${pathname === '/services' ? ' active' : ''}`}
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
                    className={`sn-mobile-subitem${pathname === svc.path ? ' active' : ''}`}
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

          <Link
            to="/about"
            className={`sn-nav-link${isAboutActive ? ' active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`sn-nav-link${isContactActive ? ' active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <Link
            to="/contact"
            className="sn-nav-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get In Touch
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8H13M9 4L13 8L9 12"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
