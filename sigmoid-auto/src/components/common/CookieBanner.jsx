import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../hooks/useI18n';
import {
  getCookieConsent,
  initConsentGatedAnalytics,
  saveCookieConsent,
} from '../../utils/cookies';
import './CookieBanner.css';

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

export default function CookieBanner() {
  const { routePrefix, ui } = useI18n();
  const [visible, setVisible] = useState(() => !getCookieConsent());
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    () => Boolean(getCookieConsent()?.analytics),
  );

  useEffect(() => {
    if (GA_MEASUREMENT_ID) {
      initConsentGatedAnalytics(GA_MEASUREMENT_ID);
    }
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
    if (analytics && GA_MEASUREMENT_ID) {
      initConsentGatedAnalytics(GA_MEASUREMENT_ID);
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
        We use essential cookies and browser storage to remember your language, regional currency, and privacy choices. Optional analytics cookies are disabled unless you accept them.{' '}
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
              <span className="cookie-banner__option-title">Analytics</span>
              <span className="cookie-banner__option-desc">
                Helps us understand aggregated traffic and improve regional pages.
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
