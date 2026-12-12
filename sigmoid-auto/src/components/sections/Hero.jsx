import { useSiteData } from '../../context/useSiteData';
import Icon from '../ui/Icon';
import './Hero.css';

const CAPABILITIES = [
  { icon: 'code',       title: 'Custom Web & Business Software', tag: 'Full-Stack' },
  { icon: 'smartphone', title: 'Mobile Apps & Internal Tools',   tag: 'iOS / Android' },
  { icon: 'cpu',        title: 'Applied AI & Smart Automation',  tag: 'LLM / RPA' },
  { icon: 'cloud',      title: 'Cloud Systems & Data Pipelines', tag: 'AWS / GCP' },
];

export default function Hero() {
  const { hasPortfolio } = useSiteData();

  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToWork = () => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero" aria-label="Hero section">
      <div className="grid-bg" aria-hidden="true" />

      <div className="container hero__layout">
        {/* Left Editorial Column */}
        <div className="hero__content">
          <h1 className="hero__title">
            Custom software built for your business — <span className="gradient-text">powered by AI</span> where it counts.
          </h1>

          <p className="hero__subtitle">
            From web platforms, mobile apps, and internal tools to cloud infrastructure, we build whatever your business needs — and integrate AI wherever it saves time, cuts manual work, or improves decisions.
          </p>

          <div className="hero__cta">
            <button className="btn btn-primary hero__btn-main" onClick={scrollToContact}>
              <span>Start a Project</span>
              <Icon name="arrow-right" size={16} />
            </button>
            {hasPortfolio && (
              <button className="btn btn-outline hero__btn-secondary" onClick={scrollToWork}>
                <span>View Case Studies</span>
              </button>
            )}
          </div>

          <div className="hero__meta-row">
            <span className="hero__meta-item">
              <Icon name="check-circle" size={15} />
              <span>24h Technical Response</span>
            </span>
            <span className="hero__meta-item">
              <Icon name="shield-check" size={15} />
              <span>Full IP Ownership</span>
            </span>
            <span className="hero__meta-item">
              <Icon name="globe" size={15} />
              <span>Startups, MSMEs &amp; Enterprises</span>
            </span>
          </div>
        </div>

        {/* Right Engineering Specification Panel */}
        <aside className="hero__panel glass-card" aria-label="Engineering overview">
          <div className="hero__panel-header">
            <span className="hero__panel-code">SYSTEMS OVERVIEW // SA-01</span>
            <span className="hero__panel-status">AVAILABLE FOR NEW PROJECTS</span>
          </div>

          <div className="hero__panel-kpis">
            {[
              { value: '50+', label: 'Systems Shipped' },
              { value: '15+', label: 'Senior Engineers' },
              { value: '3+ yrs', label: 'Production Track' },
            ].map(({ value, label }) => (
              <div key={label} className="hero__panel-kpi">
                <span className="hero__panel-kpi-val">{value}</span>
                <span className="hero__panel-kpi-lbl">{label}</span>
              </div>
            ))}
          </div>

          <div className="hero__panel-list">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="hero__panel-row">
                <span className="hero__panel-icon">
                  <Icon name={cap.icon} size={17} />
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
