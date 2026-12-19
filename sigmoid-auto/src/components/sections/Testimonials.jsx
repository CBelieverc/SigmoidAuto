import { useState, useEffect, useRef } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useTestimonials } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import Icon from '../ui/Icon';
import './Testimonials.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef(null);
  const sectionRef = useScrollAnimation(0.1);
  const { data: rawTestimonials, loading, error } = useTestimonials();
  const { ui, localizeArray } = useI18n();

  const list = localizeArray('testimonials', rawTestimonials) ?? [];

  const goTo = (index) => {
    setActive(index);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => setActive((a) => (a + 1) % list.length), 5000);
  };

  useEffect(() => {
    if (!list.length) return;
    intervalRef.current = setInterval(() => setActive((a) => (a + 1) % list.length), 5000);
    return () => clearInterval(intervalRef.current);
  }, [list.length]);

  if (!loading && (error || !list.length)) return null;

  return (
    <section className="section testimonials" aria-label="Client testimonials">
      <div className="glow-orb glow-orb-cyan testimonials__orb" aria-hidden="true" />
      <div ref={sectionRef} className="container">
        <div className="testimonials__header">
          <div className="section-label">{ui.testimonials.label}</div>
          <h2 className="section-title">
            {ui.testimonials.titlePrefix} <span className="gradient-text">{ui.testimonials.titleHighlight}</span>
          </h2>
        </div>

        {loading ? (
          <div className="testimonials__skeleton glass-card">
            <div className="skeleton skeleton--stars" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--line-sm" />
            <div className="skeleton skeleton--author" />
          </div>
        ) : (
          <div className="testimonials__carousel fade-up stagger-2">
            <div className="testimonials__track">
              {list.map((t, i) => (
                <div
                  key={t.id}
                  className={`testimonial-card glass-card ${i === active ? 'testimonial-card--active' : ''}`}
                  aria-hidden={i !== active}
                >
                  <div className="testimonial-card__stars" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Icon key={idx} name="star" size={16} />
                    ))}
                  </div>
                  <blockquote className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</blockquote>
                  <div className="testimonial-card__author">
                    <div className="testimonial-card__avatar" aria-hidden="true">{t.avatar}</div>
                    <div>
                      <p className="testimonial-card__name">{t.name}</p>
                      <p className="testimonial-card__role">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="testimonials__dots" role="tablist" aria-label="Testimonial navigation">
              {list.map((_, i) => (
                <button
                  key={i}
                  className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
                  onClick={() => goTo(i)}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
