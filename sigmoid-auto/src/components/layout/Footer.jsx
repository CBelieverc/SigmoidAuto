import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FOOTER_LINKS } from '../../data/siteData';
import { useServices } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import { openCookieSettings } from '../../utils/cookies';
import { api } from '../../api/client';
import Icon from '../ui/Icon';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const { ui, routePrefix, localizeArray } = useI18n();
  const { data: rawServices } = useServices();
  const localizedServices = localizeArray('services', rawServices) ?? [];
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const footerLinkTranslations = {
    Company: ui.footer.companyTitle,
    Services: ui.footer.servicesTitle,
    Legal: ui.footer.legalTitle,
    'About Us': ui.footer.aboutUs,
    Team: ui.footer.team,
    Careers: ui.footer.careers,
    Blog: ui.footer.blog,
    'Privacy Policy': ui.footer.privacy,
    'Terms of Service': ui.footer.terms,
    'Contact Us': ui.footer.contactUs,
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus('error');
      setNewsletterMsg(ui.footer.invalidEmail);
      return;
    }

    setNewsletterStatus('sending');
    setNewsletterMsg('');
    try {
      const res = await api.subscribeNewsletter({ email: trimmed });
      setNewsletterStatus('success');
      setNewsletterMsg(res?.data?.message || ui.footer.subscribed);
      setEmail('');
    } catch (err) {
      setNewsletterStatus('error');
      setNewsletterMsg(err?.message || ui.footer.subscribeFailed);
    }
  };

  const handleLink = (e, item) => {
    if (item.type === 'scroll') {
      e.preventDefault();
      const id = item.href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(routePrefix || '/');
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300);
      }
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <Link to={routePrefix || '/'} className="footer__logo">
              <span className="footer__logo-icon" aria-hidden="true">
                <Icon name="brand" size={18} />
              </span>
              <span>Sigmoid <span className="gradient-text">Auto</span></span>
            </Link>
            <p className="footer__tagline">{ui.footer.tagline}</p>
            <div className="footer__social" aria-label="Social media links">
              {[
                { label: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/918618268008' },
                { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com' },
                { label: 'Twitter', icon: 'twitter', href: 'https://twitter.com' },
                { label: 'GitHub', icon: 'github', href: 'https://github.com' },
                { label: 'Instagram', icon: 'instagram', href: 'https://instagram.com' },
              ].map(({ label, icon, href }) => (
                <a key={label} href={href} className="footer__social-link" aria-label={label} target="_blank" rel="noopener noreferrer">
                  <Icon name={icon} size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category} className="footer__col">
              <h3 className="footer__col-title">{footerLinkTranslations[category] || category}</h3>
              <ul className="footer__col-links">
                {links.map((item, idx) => {
                  const translatedLabel =
                    category === 'Services'
                      ? localizedServices[idx]?.title || item.label
                      : footerLinkTranslations[item.label] || item.label;
                  return (
                    <li key={item.label}>
                      {item.type === 'route' ? (
                        <Link to={`${routePrefix}${item.href}`} className="footer__link">
                          {translatedLabel}
                        </Link>
                      ) : (
                        <a href={item.href} className="footer__link" onClick={(e) => handleLink(e, item)}>
                          {translatedLabel}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="footer__newsletter">
            <h3 className="footer__col-title">{ui.footer.stayUpdated}</h3>
            <p className="footer__newsletter-text">{ui.footer.newsletterText}</p>
            <form className="footer__newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
              <input
                type="email"
                placeholder={ui.footer.newsletterPlaceholder}
                className="footer__input"
                aria-label="Email for newsletter"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (newsletterStatus !== 'idle') {
                    setNewsletterStatus('idle');
                    setNewsletterMsg('');
                  }
                }}
                required
              />
              <button
                type="submit"
                className="btn btn-primary footer__newsletter-btn"
                disabled={newsletterStatus === 'sending'}
              >
                {newsletterStatus === 'sending' ? ui.footer.subscribing : ui.footer.subscribe}
              </button>
              {newsletterMsg && (
                <p
                  className={`footer__newsletter-msg footer__newsletter-msg--${newsletterStatus}`}
                  role={newsletterStatus === 'error' ? 'alert' : 'status'}
                >
                  {newsletterMsg}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="divider" />

        <div className="footer__bottom">
          <p className="footer__copy">© {currentYear} {ui.footer.copyright}</p>
          <nav className="footer__bottom-links" aria-label="Footer legal links">
            <Link to={`${routePrefix}/privacy`} className="footer__link">{ui.footer.privacy}</Link>
            <Link to={`${routePrefix}/terms`} className="footer__link">{ui.footer.terms}</Link>
            <button
              type="button"
              className="footer__link"
              onClick={openCookieSettings}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: 'inherit' }}
            >
              Cookie Settings
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
