import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FOOTER_LINKS } from '../../data/siteData';
import { api } from '../../api/client';
import Icon from '../ui/Icon';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }

    setNewsletterStatus('sending');
    setNewsletterMsg('');
    try {
      const res = await api.subscribeNewsletter({ email: trimmed });
      setNewsletterStatus('success');
      setNewsletterMsg(res?.data?.message || 'Thanks for subscribing!');
      setEmail('');
    } catch (err) {
      setNewsletterStatus('error');
      setNewsletterMsg(err?.message || 'Subscription failed. Please try again.');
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
        // On non-home pages, navigate home then scroll
        navigate('/');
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
            <Link to="/" className="footer__logo">
              <span className="footer__logo-icon" aria-hidden="true">
                <Icon name="brand" size={18} />
              </span>
              <span>Sigmoid <span className="gradient-text">Auto</span></span>
            </Link>
            <p className="footer__tagline">
              Custom software, web &amp; mobile apps, and cloud systems — enhanced with practical AI wherever it improves your business.
            </p>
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
              <h3 className="footer__col-title">{category}</h3>
              <ul className="footer__col-links">
                {links.map((item) => (
                  <li key={item.label}>
                    {item.type === 'route' ? (
                      <Link to={item.href} className="footer__link">{item.label}</Link>
                    ) : (
                      <a href={item.href} className="footer__link" onClick={(e) => handleLink(e, item)}>
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="footer__newsletter">
            <h3 className="footer__col-title">Stay Updated</h3>
            <p className="footer__newsletter-text">Get engineering insights, practical AI use cases, and company updates delivered to your inbox.</p>
            <form className="footer__newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
              <input
                type="email"
                placeholder="your@email.com"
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
                {newsletterStatus === 'sending' ? 'Subscribing...' : 'Subscribe'}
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
          <p className="footer__copy">© {currentYear} Sigmoid Auto Private Limited. All rights reserved. Engineered in India.</p>
          <nav className="footer__bottom-links" aria-label="Footer legal links">
            <Link to="/privacy" className="footer__link">Privacy Policy</Link>
            <Link to="/terms" className="footer__link">Terms of Service</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
