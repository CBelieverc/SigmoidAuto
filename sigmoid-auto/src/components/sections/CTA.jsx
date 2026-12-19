import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useContact } from '../../api/hooks';
import Icon from '../ui/Icon';
import './CTA.css';

export default function CTA() {
  const ref = useScrollAnimation(0.2);
  const { data: contactInfo } = useContact();

  const whatsappRaw = (contactInfo?.whatsapp || '+918618268008').replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent("Hi Sigmoid Auto, I'd like to discuss a project.")}`;
  const calUrl = contactInfo?.cal_url || import.meta.env?.VITE_CAL_URL || 'https://cal.com/sigmoidauto/15min';
  const email = contactInfo?.email || 'hello@sigmoidauto.com';

  const handleBookCall = (e) => {
    if (calUrl) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('sigmoid:open-call'));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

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
          Share your idea, book a quick 15-minute intro call, or chat directly on WhatsApp.
        </p>
        <div className="cta-banner__cta fade-up stagger-3">
          <a
            href={calUrl || '#contact'}
            {...(calUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="btn btn-primary cta-banner__btn"
            onClick={handleBookCall}
          >
            <Icon name="calendar" size={16} />
            <span>Book a 15-Min Call</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline cta-banner__btn"
          >
            <Icon name="whatsapp" size={16} />
            <span>WhatsApp Us</span>
          </a>
          <a href={`mailto:${email}`} className="btn btn-outline cta-banner__btn">
            <Icon name="mail" size={16} />
            <span>{email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
