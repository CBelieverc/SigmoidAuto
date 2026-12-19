import { useSiteData } from '../../context/useSiteData';
import { useI18n } from '../../hooks/useI18n';
import Icon from '../ui/Icon';
import './Hero.css';

const CAPABILITY_ICONS = ['code', 'smartphone', 'cpu', 'cloud'];

export default function Hero() {
  const { hasPortfolio } = useSiteData();
  const { ui } = useI18n();

  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToWork = () => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero" aria-label="Hero section">
      <div className="grid-bg" aria-hidden="true" />

      <div className="container hero__layout">
        {/* Left Editorial Column */}
        <div className="hero__content">
          <h1 className="hero__title">
            {ui.hero.titlePrefix}{' '}
            <span className="gradient-text">{ui.hero.titleHighlight}</span>{' '}
            {ui.hero.titleSuffix}
          </h1>

          <p className="hero__subtitle">{ui.hero.subtitle}</p>

          <div className="hero__cta">
            <button className="btn btn-primary hero__btn-main" onClick={scrollToContact}>
              <span>{ui.hero.startProject}</span>
              <Icon name="arrow-right" size={16} />
            </button>
            {hasPortfolio && (
              <button className="btn btn-outline hero__btn-secondary" onClick={scrollToWork}>
                <span>{ui.hero.viewCaseStudies}</span>
              </button>
            )}
          </div>

          <div className="hero__meta-row">
            <span className="hero__meta-item">
              <Icon name="check-circle" size={15} />
              <span>{ui.hero.metaResponse}</span>
            </span>
            <span className="hero__meta-item">
              <Icon name="shield-check" size={15} />
              <span>{ui.hero.metaIp}</span>
            </span>
            <span className="hero__meta-item">
              <Icon name="globe" size={15} />
              <span>{ui.hero.metaClients}</span>
            </span>
          </div>
        </div>

        {/* Right Capabilities Card */}
        <aside className="hero__panel glass-card" aria-label={ui.hero.panelLabel}>
          <div className="hero__panel-list">
            {ui.hero.capabilities.map((cap, idx) => (
              <div key={cap.title} className="hero__panel-row">
                <span className="hero__panel-icon">
                  <Icon name={CAPABILITY_ICONS[idx] || 'code'} size={17} />
                </span>
                <span className="hero__panel-title">{cap.title}</span>
                <span className="hero__panel-tag">{cap.tag}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
