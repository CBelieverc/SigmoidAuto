import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useRegionCurrency } from '../../hooks/useRegionCurrency';
import { useContact } from '../../api/hooks';
import Icon from '../ui/Icon';
import './EntrySprints.css';

const ENTRY_SPRINTS = [
  {
    id: 'mvp-architecture-sprint',
    serviceName: '2-Week MVP & Architecture Sprint',
    timeline: '2 Weeks',
    priceKey: 'sprintMvpPrice',
    priceNote: '100% credited toward your full build if you proceed',
    title: '2-Week MVP & Architecture Sprint',
    description:
      'See how your product will look, work, and cost before committing to full-scale development.',
    deliverables: [
      'Interactive clickable prototype so you can test every screen',
      'Clear technical plan covering system design, integrations & security',
      'Monthly cloud hosting and third-party software cost breakdown',
      'Fixed price and week-by-week delivery plan for the full build',
    ],
    ctaLabel: 'Book 15-Min Intro Call',
    formLabel: 'Start With This Sprint',
    defaultMessage:
      'Hi, I would like to start with the 2-Week MVP & Architecture Sprint. Here is a quick overview of what we want to build:',
  },
  {
    id: 'operations-automation-audit',
    serviceName: '1-Week Operations Automation Audit',
    timeline: '1 Week',
    priceKey: 'sprintAuditPrice',
    priceNote: 'Includes 1 working automation built and live in Week 1',
    title: '1-Week Operations Automation Audit',
    description:
      'Remove repetitive manual work across WhatsApp, spreadsheets, email, and your existing CRM or billing tools.',
    deliverables: [
      'Review of your daily workflows to spot where staff hours are lost',
      'Top-3 improvement roadmap ranked by time and cost savings',
      '1 live working automation built and connected to your tools',
      'Simple handover guide and short walkthrough for your team',
    ],
    ctaLabel: 'Book 15-Min Intro Call',
    formLabel: 'Start With This Audit',
    defaultMessage:
      'Hi, I would like to start with the 1-Week Operations Automation Audit. Here are the manual workflows we want to streamline:',
  },
];

export default function EntrySprints() {
  const ref = useScrollAnimation(0.1);
  const { data: contactInfo } = useContact();
  const { currency, currencyCode, setCurrencyCode, currencyOptions } = useRegionCurrency();

  const calUrl = contactInfo?.cal_url || import.meta.env?.VITE_CAL_URL || 'https://cal.com/sigmoidauto/15min';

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
            <div className="section-label">Start Small</div>
            <h2 id="sprints-heading" className="section-title">
              Not Ready for a Full Build? <span className="gradient-text">Start Here</span>
            </h2>
            <p className="section-subtitle">
              Begin with a short, fixed-price engagement to validate your product or automate a bottleneck—no long-term lock-in.
            </p>
          </div>

          <div className="entry-sprints__currency">
            <label htmlFor="sprint-currency-select" className="entry-sprints__currency-label">
              Pricing for {currency.region}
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
          {ENTRY_SPRINTS.map((sprint, idx) => (
            <article key={sprint.id} className={`sprint-card glass-card fade-up stagger-${idx + 1}`}>
              <div className="sprint-card__top">
                <span className="tag">{sprint.timeline} · Fixed Fee</span>
                <div className="sprint-card__price-group">
                  <span className="sprint-card__price">{currency[sprint.priceKey]}</span>
                </div>
              </div>

              <h3 className="sprint-card__title">{sprint.title}</h3>
              <p className="sprint-card__desc">{sprint.description}</p>
              <p className="sprint-card__note">{sprint.priceNote}</p>

              <div className="sprint-card__list-wrap">
                <p className="sprint-card__list-heading">What you get</p>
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
