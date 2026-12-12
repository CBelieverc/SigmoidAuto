import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './CTA.css';

export default function CTA() {
  const ref = useScrollAnimation(0.2);

  return (
    <section className="cta-banner" aria-labelledby="cta-heading">
      <div className="cta-banner__bg" aria-hidden="true" />
      <div className="cta-banner__orb cta-banner__orb-1" aria-hidden="true" />
      <div className="cta-banner__orb cta-banner__orb-2" aria-hidden="true" />

      <div ref={ref} className="container cta-banner__content">
        <p className="cta-banner__eyebrow fade-up">Ready to transform your business?</p>
        <h2 id="cta-heading" className="cta-banner__title fade-up stagger-1">
          Let&apos;s Build Something <span className="gradient-text">Extraordinary</span> Together
        </h2>
        <p className="cta-banner__sub fade-up stagger-2">
          Share your idea with us. We&apos;ll get back within 24 hours with a no-obligation consultation.
        </p>
        <div className="cta-banner__cta fade-up stagger-3">
          <a
            href="#contact"
            className="btn btn-primary cta-banner__btn"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            Start Your Project Today
          </a>
          <a href="mailto:hello@sigmoidauto.com" className="btn btn-outline cta-banner__btn">
            hello@sigmoidauto.com
          </a>
        </div>
      </div>
    </section>
  );
}
