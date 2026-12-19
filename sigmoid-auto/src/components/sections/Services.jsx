import { useStaggerAnimation } from '../../hooks/useScrollAnimation';
import { useServices } from '../../api/hooks';
import Icon from '../ui/Icon';
import './Services.css';

function ServiceCard({ service, index }) {
  return (
    <div className={`service-card glass-card fade-up stagger-${(index % 6) + 1}`}>
      <div className="service-card__icon-wrap" aria-hidden="true">
        <span className="service-card__icon">
          <Icon name={service.icon} size={22} />
        </span>
      </div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.description}</p>
      <div className="service-card__tags">
        {service.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <a
        href="#contact"
        className="service-card__link"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        Learn more <Icon name="arrow-right" size={14} />
      </a>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="service-card glass-card service-card--skeleton">
      <div className="skeleton skeleton--icon" />
      <div className="skeleton skeleton--title" />
      <div className="skeleton skeleton--line" />
      <div className="skeleton skeleton--line skeleton--line-sm" />
    </div>
  );
}

export default function Services() {
  const containerRef = useStaggerAnimation(0.05);
  const { data: services, loading, error } = useServices();

  if (!loading && (error || !services || services.length === 0)) return null;

  return (
    <section id="services" className="section services">
      <div className="grid-bg" aria-hidden="true" />
      <div className="glow-orb glow-orb-cyan services__orb" aria-hidden="true" />
      <div className="container">
        <div className="services__header">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">Our <span className="gradient-text">Services</span></h2>
          <p className="section-subtitle">
            From custom web and mobile products to cloud systems and practical AI — we build whatever your business needs.
          </p>
        </div>
        <div ref={containerRef} className="services__grid">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : (services ?? []).map((service, i) => (
                <ServiceCard key={service.id} service={service} index={i} />
              ))}
        </div>
      </div>
    </section>
  );
}
