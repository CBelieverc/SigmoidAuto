import { useStaggerAnimation } from '../../hooks/useScrollAnimation';
import { useRegionCurrency } from '../../hooks/useRegionCurrency';
import { useContact, useServices } from '../../api/hooks';
import Icon from '../ui/Icon';
import './Services.css';

const ENTRY_SPRINTS = [
  {
    id: 'mvp-architecture-sprint',
    serviceName: '2-Week MVP / Architecture Sprint',
    timeline: '2 Weeks',
    priceKey: 'sprintMvpPrice',
    priceNote: '100% credited toward full build if you proceed',
    title: '2-Week MVP / Architecture Sprint',
    description:
      'Validate product scope, technical architecture, and user flows before committing to a full development build.',
    deliverables: [
      'Clickable Figma / UI prototype for core user journeys',
      'Database schema, API spec & system architecture',
      'Cloud infrastructure & third-party cost estimate',
      'Fixed-scope quote and milestone plan for full build',
    ],
    ctaLabel: 'Book Sprint',
    defaultMessage:
      'Interested in the 2-Week MVP / Architecture Sprint. Here is what we want to validate and build:',
  },
  {
    id: 'operations-automation-audit',
    serviceName: '1-Week Operations Automation Audit',
    timeline: '1 Week',
    priceKey: 'sprintAuditPrice',
    priceNote: 'Includes 1 live automation shipped during the week',
    title: '1-Week Operations Automation Audit',
    description:
      'Turn repetitive manual work across WhatsApp, spreadsheets, email, and your ERP/CRM into reliable automated workflows.',
    deliverables: [
      'Audit of current manual workflows across ops & support',
      'ROI & implementation roadmap for top 3 bottlenecks',
      '1 working production automation built and shipped live',
      'Documentation and quick team handover walkthrough',
    ],
    ctaLabel: 'Book Audit',
    defaultMessage:
      'Interested in the 1-Week Operations Automation Audit. Here are the manual workflows we want to streamline:',
  },
];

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
  const { data: contactInfo } = useContact();
  const { currency, currencyCode, setCurrencyCode, currencyOptions } = useRegionCurrency();

  if (!loading && (error || !services || services.length === 0)) return null;

  const calUrl = contactInfo?.cal_url || import.meta.env?.VITE_CAL_URL || 'https://cal.com/sigmoidauto/15min';

  const handleScopeViaForm = (sprint) => {
    window.dispatchEvent(
      new CustomEvent('sigmoid:select-sprint', {
        detail: {
          service: sprint.serviceName,
          budget: 'under-5',
          message: `${sprint.defaultMessage} (${currency.code} ${currency[sprint.priceKey]})`,
        },
      }),
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="section services">
      <div className="grid-bg" aria-hidden="true" />
      <div className="glow-orb glow-orb-cyan services__orb" aria-hidden="true" />
      <div className="container">
        <div className="services__header">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">
            Our <span className="gradient-text">Services</span>
          </h2>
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

        {/* Fixed-Scope Entry Offers */}
        <div className="sprints" id="sprints" aria-labelledby="sprints-heading">
          <div className="sprints__header">
            <div>
              <div className="section-label">Start Small</div>
              <h3 id="sprints-heading" className="sprints__title">
                Start With a <span className="gradient-text">Fixed-Scope Sprint</span>
              </h3>
              <p className="sprints__subtitle">
                Prefer a low-risk starting point before committing to a full build? Start with a clear deliverable and fixed fee.
              </p>
            </div>
            <div className="sprints__currency">
              <label htmlFor="sprint-currency-select" className="sprints__currency-label">
                Region pricing ({currency.region})
              </label>
              <select
                id="sprint-currency-select"
                className="sprints__currency-select"
                value={currencyCode}
                onChange={(e) => setCurrencyCode(e.target.value)}
                aria-label="Select regional currency"
              >
                {currencyOptions.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.region} — {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="sprints__grid">
            {ENTRY_SPRINTS.map((sprint) => (
              <article key={sprint.id} className="sprint-card glass-card">
                <div className="sprint-card__top">
                  <span className="tag">{sprint.timeline} · Fixed Fee</span>
                  <div className="sprint-card__price-wrap">
                    <span className="sprint-card__price">{currency[sprint.priceKey]}</span>
                  </div>
                </div>
                <h4 className="sprint-card__title">{sprint.title}</h4>
                <p className="sprint-card__desc">{sprint.description}</p>
                <p className="sprint-card__note">{sprint.priceNote}</p>
                <ul className="sprint-card__deliverables">
                  {sprint.deliverables.map((item) => (
                    <li key={item} className="sprint-card__deliverable">
                      <Icon name="check" size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="sprint-card__actions">
                  <a
                    href={calUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary sprint-card__btn"
                  >
                    <Icon name="calendar" size={15} />
                    <span>{sprint.ctaLabel}</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline sprint-card__btn"
                    onClick={() => handleScopeViaForm(sprint)}
                  >
                    <span>Scope via Form</span>
                    <Icon name="arrow-right" size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
