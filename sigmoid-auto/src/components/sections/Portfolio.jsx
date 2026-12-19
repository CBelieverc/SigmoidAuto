import { useStaggerAnimation } from '../../hooks/useScrollAnimation';
import { usePortfolio } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import Icon from '../ui/Icon';
import './Portfolio.css';

function PortfolioCard({ item, index }) {
  return (
    <article
      className={`portfolio-card glass-card fade-up stagger-${index + 1}`}
      style={{ '--card-bg': item.gradient }}
    >
      <div className="portfolio-card__visual" aria-hidden="true">
        {item.image
          ? <img src={item.image} alt="" className="portfolio-card__visual-img" />
          : <div style={{ position: 'absolute', inset: 0, background: item.gradient }} />
        }
        <div className="portfolio-card__visual-overlay" style={{ background: item.gradient }} />
        <span className="portfolio-card__visual-tag tag">{item.tag}</span>
      </div>
      <div className="portfolio-card__body">
        <h3 className="portfolio-card__title">{item.title}</h3>
        <p className="portfolio-card__desc">{item.description}</p>
        <ul className="portfolio-card__metrics">
          {item.metrics.map((m) => (
            <li key={m} className="portfolio-card__metric">
              <span className="portfolio-card__metric-dot" aria-hidden="true">
                <Icon name="check" size={14} />
              </span>
              {m}
            </li>
          ))}
        </ul>
        <div className="portfolio-card__tech">
          {item.tech.map((t) => (
            <span key={t} className="tag tag-cyan">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const containerRef = useStaggerAnimation(0.1);
  const { data: rawPortfolio, loading, error } = usePortfolio();
  const { ui, localizeArray } = useI18n();
  const portfolio = localizeArray('portfolio', rawPortfolio);

  if (!loading && (error || !portfolio || portfolio.length === 0)) return null;

  return (
    <section id="portfolio" className="section portfolio">
      <div className="grid-bg" aria-hidden="true" />
      <div className="glow-orb glow-orb-purple portfolio__orb" aria-hidden="true" />
      <div className="container">
        <div className="portfolio__header">
          <div className="section-label">{ui.portfolio.label}</div>
          <h2 className="section-title">
            {ui.portfolio.titlePrefix} <span className="gradient-text">{ui.portfolio.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{ui.portfolio.subtitle}</p>
        </div>
        <div ref={containerRef} className="portfolio__grid">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="portfolio-card glass-card">
                  <div className="skeleton" style={{ height: '10rem', borderRadius: '0.75rem 0.75rem 0 0' }} />
                  <div style={{ padding: '1.5rem' }}>
                    <div className="skeleton" style={{ width: '60%', height: '1.25rem', borderRadius: '0.25rem', marginBottom: '0.75rem' }} />
                    <div className="skeleton" style={{ width: '100%', height: '2.5rem', borderRadius: '0.25rem' }} />
                  </div>
                </div>
              ))
            : portfolio.map((item, i) => (
                <PortfolioCard key={item.id} item={item} index={i} />
              ))}
        </div>
        <div className="portfolio__cta">
          <a
            href="#contact"
            className="btn btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {ui.portfolio.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
