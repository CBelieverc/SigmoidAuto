import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../../hooks/useI18n';
import {
  captureAttribution,
  getCookieConsent,
  initConsentGatedAnalytics,
  saveCookieConsent,
  trackEvent,
  trackPageView,
} from '../../utils/cookies';
import './CookieBanner.css';

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

export default function CookieBanner() {
  const { routePrefix, ui } = useI18n();
  const location = useLocation();
  const [visible, setVisible] = useState(() => !getCookieConsent());
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    () => Boolean(getCookieConsent()?.analytics),
  );

  useEffect(() => {
    const consent = getCookieConsent();
    if (consent?.analytics) {
      captureAttribution(location.pathname, location.search);
      if (GA_MEASUREMENT_ID) {
        initConsentGatedAnalytics(GA_MEASUREMENT_ID);
        trackPageView(location.pathname);
      }
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (event) => {
      const anchor = event.target?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.includes('cal.com')) {
        trackEvent('book_cal_click', { page_path: location.pathname, href });
      } else if (href.includes('wa.me')) {
        trackEvent('whatsapp_click', { page_path: location.pathname, href });
      } else if (href.startsWith('mailto:') || href.startsWith('tel:')) {
        trackEvent('direct_contact_click', { page_path: location.pathname, href });
      }
    };
    const onSprintSelect = (event) => {
      trackEvent('sprint_select', { sprint_id: event?.detail?.id || 'unknown', page_path: location.pathname });
    };
    document.addEventListener('click', onDocClick);
    window.addEventListener('sigmoid:select-sprint', onSprintSelect);
    return () => {
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('sigmoid:select-sprint', onSprintSelect);
    };
  }, [location.pathname]);

  useEffect(() => {
    const handleOpen = () => {
      const current = getCookieConsent();
      setAnalyticsEnabled(Boolean(current?.analytics));
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener('sigmoid:open-cookie-settings', handleOpen);
    return () => window.removeEventListener('sigmoid:open-cookie-settings', handleOpen);
  }, []);

  if (!visible) return null;

  const handleSave = (analytics) => {
    saveCookieConsent({ necessary: true, analytics });
    if (analytics) {
      captureAttribution(location.pathname, location.search);
      if (GA_MEASUREMENT_ID) {
        initConsentGatedAnalytics(GA_MEASUREMENT_ID);
      }
    }
    setVisible(false);
    setShowPrefs(false);
  };

  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie preferences">
      <div className="cookie-banner__header">
        <h2 className="cookie-banner__title">Cookie Preferences</h2>
      </div>
      <p className="cookie-banner__text">
        We use essential cookies to remember your language, regional currency, and privacy choices. With your permission, we also use lightweight analytics cookies to understand which pages and campaigns bring visitors to Sigmoid Auto.{' '}
        <Link to={`${routePrefix}/privacy`} className="cookie-banner__link">
          {ui.footer.privacy}
        </Link>
      </p>

      {showPrefs && (
        <div className="cookie-banner__prefs">
          <div className="cookie-banner__option">
            <div>
              <span className="cookie-banner__option-title">Essential Storage</span>
              <span className="cookie-banner__option-desc">
                Required for language, regional currency, and saving your cookie choice.
              </span>
            </div>
            <span className="cookie-banner__badge">Always on</span>
          </div>
          <label className="cookie-banner__option">
            <div>
              <span className="cookie-banner__option-title">Analytics &amp; Attribution</span>
              <span className="cookie-banner__option-desc">
                Helps us measure referral sources, regional page visits, and inquiry attribution without selling data.
              </span>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              aria-label="Enable analytics cookies"
            />
          </label>
        </div>
      )}

      <div className="cookie-banner__actions">
        <button
          type="button"
          className="cookie-banner__btn cookie-banner__btn--primary"
          onClick={() => handleSave(true)}
        >
          Accept All
        </button>
        <button
          type="button"
          className="cookie-banner__btn"
          onClick={() => handleSave(false)}
        >
          Essential Only
        </button>
        {showPrefs ? (
          <button
            type="button"
            className="cookie-banner__btn cookie-banner__btn--ghost"
            onClick={() => handleSave(analyticsEnabled)}
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            className="cookie-banner__btn cookie-banner__btn--ghost"
            onClick={() => setShowPrefs(true)}
          >
            Customize
          </button>
        )}
      </div>
    </aside>
  );
}
