import { useStaggerAnimation } from '../../hooks/useScrollAnimation';
import { useAbout } from '../../api/hooks';
import { useSiteData } from '../../context/useSiteData';
import Icon from '../ui/Icon';
import './About.css';

export default function About() {
  const { data: about, loading, error } = useAbout();
  const { hasPortfolio } = useSiteData();
  const containerRef = useStaggerAnimation(0.1);

  if (!loading && (error || !about)) return null;

  return (
    <section id="about" className="section about">
      <div className="glow-orb glow-orb-purple about__orb" aria-hidden="true" />
      <div className="container">
        <div className="about__grid">
          {/* Left: Text */}
          <div ref={containerRef} className="about__text">
            <div className="section-label">About Us</div>
            {loading ? (
              <>
                <div className="skeleton" style={{ width: '70%', height: '2.5rem', borderRadius: '0.5rem', marginBottom: '1rem' }} />
                <div className="skeleton" style={{ width: '100%', height: '5rem', borderRadius: '0.5rem', marginBottom: '1rem' }} />
                <div className="skeleton" style={{ width: '90%', height: '3rem', borderRadius: '0.5rem' }} />
              </>
            ) : (
              <>
                <h2 className="section-title fade-up stagger-1">
                  {about.headline.split(' ').slice(0, -1).join(' ')}&nbsp;
                  <span className="gradient-text">{about.headline.split(' ').slice(-1)}</span>
                </h2>
                <p className="section-subtitle fade-up stagger-2">{about.subtext}</p>
                <p className="about__body fade-up stagger-3">{about.body}</p>
              </>
            )}
            <div className="about__cta-row fade-up stagger-4">
              <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Let&apos;s Talk
              </a>
              {hasPortfolio && (
                <a href="#portfolio" className="btn btn-outline" onClick={(e) => { e.preventDefault(); document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}>
                  See Our Work
                </a>
              )}
            </div>
          </div>

          {/* Right: Value Cards */}
          <div className="about__values">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="about__value-card glass-card">
                    <div className="skeleton" style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', flexShrink: 0 }} />
                    <div className="about__value-content" style={{ flex: 1 }}>
                      <div className="skeleton" style={{ width: '60%', height: '1rem', borderRadius: '0.25rem', marginBottom: '0.5rem' }} />
                      <div className="skeleton" style={{ width: '100%', height: '2.5rem', borderRadius: '0.25rem' }} />
                    </div>
                  </div>
                ))
              : about.values.map((v) => (
                  <div key={v.title} className="about__value-card glass-card">
                    <div className="about__value-icon" aria-hidden="true">
                      <Icon name={v.icon} size={20} />
                    </div>
                    <div className="about__value-content">
                      <h3 className="about__value-title">{v.title}</h3>
                      <p className="about__value-desc">{v.description}</p>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}
