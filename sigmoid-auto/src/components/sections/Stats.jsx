import { useEffect, useRef, useState } from 'react';
import { useStats } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import './Stats.css';

export default function Stats() {
  const { data: rawStats, loading, error } = useStats();
  const { localizeArray } = useI18n();
  const stats = localizeArray('stats', rawStats);
  const [started, setStarted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  if (!loading && (error || !stats || stats.length === 0)) return null;

  return (
    <section className="stats" aria-label="Company statistics" ref={sectionRef}>
      <div className="stats__gradient-bar" aria-hidden="true" />
      <div className="container">
        <div className="stats__grid">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="stats__item">
                  <div className="stats__value skeleton" style={{ width: '6rem', height: '2.5rem', borderRadius: '0.5rem' }} />
                  <p className="stats__label skeleton" style={{ width: '7rem', height: '1rem', marginTop: '0.5rem', borderRadius: '0.25rem' }} />
                </div>
              ))
            : stats.map((stat, idx) => (
                <StatCounter key={idx} stat={stat} started={started} />
              ))}
        </div>
      </div>
      <div className="stats__gradient-bar stats__gradient-bar--bottom" aria-hidden="true" />
    </section>
  );
}

function StatCounter({ stat, started }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * stat.value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, stat.value]);

  return (
    <div className="stats__item">
      <div className="stats__value gradient-text" aria-label={`${stat.value}${stat.suffix}`}>
        {count}{stat.suffix}
      </div>
      <p className="stats__label">{stat.label}</p>
    </div>
  );
}
