import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useRegionCurrency } from '../../hooks/useRegionCurrency';
import { useContact } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import Icon from '../ui/Icon';
import './EntrySprints.css';

export default function EntrySprints() {
  const ref = useScrollAnimation(0.1);
  const { data: contactInfo } = useContact();
  const { currency, currencyCode, setCurrencyCode, currencyOptions } = useRegionCurrency();
  const { ui } = useI18n();

  const calUrl = contactInfo?.cal_url || import.meta.env?.VITE_CAL_URL || 'https://cal.com/sigmoidauto/15min';

  const sprints = [
    {
      id: 'mvp-architecture-sprint',
      serviceName: '2-Week MVP & Architecture Sprint',
      priceKey: 'sprintMvpPrice',
      ...ui.sprints.mvp,
    },
    {
      id: 'operations-automation-audit',
      serviceName: '1-Week Operations Automation Audit',
      priceKey: 'sprintAuditPrice',
      ...ui.sprints.audit,
    },
  ];

  const handleSelectSprint = (sprint) => {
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
    <section id="sprints" className="section entry-sprints" aria-labelledby="sprints-heading">
      <div ref={ref} className="container">
        <div className="entry-sprints__header">
          <div>
            <div className="section-label">{ui.sprints.label}</div>
            <h2 id="sprints-heading" className="section-title">
              {ui.sprints.titlePrefix}{' '}
              <span className="gradient-text">{ui.sprints.titleHighlight}</span>
            </h2>
            <p className="section-subtitle">{ui.sprints.subtitle}</p>
          </div>

          <div className="entry-sprints__currency">
            <label htmlFor="sprint-currency-select" className="entry-sprints__currency-label">
              {ui.sprints.pricingFor} {currency.region}
            </label>
            <select
              id="sprint-currency-select"
              className="entry-sprints__currency-select"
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

        <div className="entry-sprints__grid">
          {sprints.map((sprint, idx) => (
            <article key={sprint.id} className={`sprint-card glass-card fade-up stagger-${idx + 1}`}>
              <div className="sprint-card__top">
                <span className="tag">
                  {sprint.timeline} · {ui.sprints.fixedFeeSuffix}
                </span>
                <div className="sprint-card__price-group">
                  <span className="sprint-card__price">{currency[sprint.priceKey]}</span>
                </div>
              </div>

              <h3 className="sprint-card__title">{sprint.title}</h3>
              <p className="sprint-card__desc">{sprint.description}</p>
              <p className="sprint-card__note">{sprint.priceNote}</p>

              <div className="sprint-card__list-wrap">
                <p className="sprint-card__list-heading">{ui.sprints.whatYouGet}</p>
                <ul className="sprint-card__deliverables">
                  {sprint.deliverables.map((item) => (
                    <li key={item} className="sprint-card__deliverable">
                      <Icon name="check" size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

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
                  onClick={() => handleSelectSprint(sprint)}
                >
                  <span>{sprint.formLabel}</span>
                  <Icon name="arrow-right" size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
