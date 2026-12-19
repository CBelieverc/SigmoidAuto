import { useStaggerAnimation } from '../../hooks/useScrollAnimation';
import { useProcess } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import Icon from '../ui/Icon';
import './Process.css';

export default function Process() {
  const { data: rawSteps, loading, error } = useProcess();
  const { ui, localizeArray } = useI18n();
  const steps = localizeArray('process', rawSteps);
  const containerRef = useStaggerAnimation(0.1);

  if (!loading && (error || !steps || steps.length === 0)) return null;

  return (
    <section id="process" className="section process">
      <div className="glow-orb glow-orb-blue process__orb" aria-hidden="true" />
      <div className="container">
        <div className="process__header">
          <div className="section-label">{ui.process.label}</div>
          <h2 className="section-title">
            {ui.process.titlePrefix} <span className="gradient-text">{ui.process.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{ui.process.subtitle}</p>
        </div>

        <div ref={containerRef} className="process__steps">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className={`process__step fade-up stagger-${i + 1}`}>
                  <div className="process__step-number skeleton" style={{ width: '3rem', height: '3rem', borderRadius: '50%' }} />
                  <div className="process__step-connector" aria-hidden="true" />
                  <div className="process__step-card glass-card">
                    <div className="skeleton" style={{ width: '3rem', height: '3rem', borderRadius: '50%', marginBottom: '1rem' }} />
                    <div className="skeleton" style={{ width: '60%', height: '1.25rem', borderRadius: '0.25rem', marginBottom: '0.75rem' }} />
                    <div className="skeleton" style={{ width: '100%', height: '0.875rem', borderRadius: '0.25rem' }} />
                  </div>
                </div>
              ))
            : steps.map((step, i) => (
                <div key={step.step} className={`process__step fade-up stagger-${i + 1}`}>
                  <div className="process__step-number" aria-hidden="true">{step.step}</div>
                  <div className="process__step-connector" aria-hidden="true" />
                  <div className="process__step-card glass-card">
                    <div className="process__step-icon" aria-hidden="true">
                      <Icon name={step.icon} size={20} />
                    </div>
                    <h3 className="process__step-title">{step.title}</h3>
                    <p className="process__step-desc">{step.description}</p>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
