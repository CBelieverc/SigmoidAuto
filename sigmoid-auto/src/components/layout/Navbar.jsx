import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../../data/siteData';
import { useSiteData } from '../../context/useSiteData';
import { useI18n } from '../../hooks/useI18n';
import Icon from '../ui/Icon';
import './Navbar.css';

const NAV_KEY_MAP = {
  '#home': 'home',
  '#services': 'services',
  '#portfolio': 'work',
  '#about': 'about',
  '#process': 'process',
  '#team': 'team',
  '#blog': 'blog',
  '#contact': 'contact',
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const navigate = useNavigate();
  const { hasTeam, hasProcess, hasAbout, hasServices, hasBlog, hasPortfolio } = useSiteData();
  const { lang, routePrefix, restPath, supportedLanguages, ui, setLanguage } = useI18n();

  const isHome = restPath === '/';
  const homeUrl = routePrefix || '/';

  const visibleLinks = NAV_LINKS.filter((l) => {
    if (l.href === '#team' && !hasTeam) return false;
    if (l.href === '#process' && !hasProcess) return false;
    if (l.href === '#about' && !hasAbout) return false;
    if (l.href === '#services' && !hasServices) return false;
    if (l.href === '#portfolio' && !hasPortfolio) return false;
    if (l.href === '#blog' && !hasBlog) return false;
    return true;
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (!isHome) return;
      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    if (isHome) {
      scrollTo(id);
    } else {
      navigate(homeUrl);
      setTimeout(() => scrollTo(id), 300);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (isHome) {
      scrollTo('home');
    } else {
      navigate(homeUrl);
    }
  };

  const getLabel = (link) => {
    const key = NAV_KEY_MAP[link.href];
    return (key && ui.nav[key]) || link.label;
  };

  const activeLinkId = isHome ? activeSection : null;

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
      <div className="container navbar__inner">
        {/* Logo */}
        <a href={homeUrl} className="navbar__logo" onClick={handleLogoClick}>
          <span className="navbar__logo-icon" aria-hidden="true">
            <Icon name="brand" size={20} />
          </span>
          <span className="navbar__logo-text">
            Sigmoid <span className="gradient-text">Auto</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="navbar__links" aria-label="Main navigation">
          {visibleLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link ${activeLinkId === link.href.replace('#', '') ? 'navbar__link--active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
            >
              {getLabel(link)}
            </a>
          ))}
        </nav>

        {/* Language Switcher */}
        <div className="navbar__lang-wrap">
          <Icon name="globe" size={14} />
          <select
            className="navbar__lang-select"
            value={lang}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label={ui.nav.languageLabel}
          >
            {supportedLanguages.map((item) => (
              <option key={item.code} value={item.code}>
                {item.nativeName}
              </option>
            ))}
          </select>
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="btn btn-primary navbar__cta"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#contact');
          }}
        >
          {ui.nav.getStarted}
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="navbar__mobile-links">
          {visibleLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
            >
              {getLabel(link)}
            </a>
          ))}
          <div className="navbar__mobile-lang">
            <label htmlFor="mobile-lang-select" className="navbar__mobile-lang-label">
              {ui.nav.languageLabel}
            </label>
            <select
              id="mobile-lang-select"
              className="navbar__lang-select navbar__lang-select--mobile"
              value={lang}
              onChange={(e) => {
                setLanguage(e.target.value);
                setMenuOpen(false);
              }}
            >
              {supportedLanguages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeName} ({item.name})
                </option>
              ))}
            </select>
          </div>
          <a
            href="#contact"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
          >
            {ui.nav.getStarted}
          </a>
        </nav>
      </div>
    </header>
  );
}
