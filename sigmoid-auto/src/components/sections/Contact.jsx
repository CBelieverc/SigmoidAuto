import { useState } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useContact } from '../../api/hooks';
import { api } from '../../api/client';
import Icon from '../ui/Icon';
import './Contact.css';

const SERVICES_LIST = ['Custom Software & Web', 'Mobile App', 'Cloud & DevOps', 'Data & Analytics', 'AI & Process Automation', 'Conversational AI', 'Other'];
const INITIAL_FORM = { name: '', email: '', company: '', service: '', budget: '', message: '' };

export default function Contact() {
  const [form, setForm]         = useState(INITIAL_FORM);
  const [status, setStatus]     = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [errors, setErrors]     = useState({});
  const ref                     = useScrollAnimation(0.1);
  const { data: contactInfo }   = useContact();

  const infoItems = contactInfo ? [
    { icon: 'mail',    label: 'Email',    value: contactInfo.email,   href: `mailto:${contactInfo.email}` },
    { icon: 'phone',   label: 'Phone',    value: contactInfo.phone,   href: `tel:${contactInfo.phone.replace(/\s/g, '')}` },
    { icon: 'map-pin', label: 'Location', value: contactInfo.address, href: '#' },
  ] : [
    { icon: 'mail',    label: 'Email',    value: 'hello@sigmoidauto.com', href: 'mailto:hello@sigmoidauto.com' },
    { icon: 'phone',   label: 'Phone',    value: '+91 98765 43210',       href: 'tel:+919876543210' },
    { icon: 'map-pin', label: 'Location', value: 'Bangalore, India',      href: '#' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Valid email address is required.';
    }
    if (!form.message.trim()) next.message = 'Please tell us about your project.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setStatus('sending');
    setErrorMsg('');
    try {
      await api.submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim() || null,
        service: form.service || null,
        budget: form.budget || null,
        message: form.message.trim(),
      });
      setForm(INITIAL_FORM);
      setErrors({});
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err?.message || 'Unable to send your message right now. Please try again.');
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="glow-orb glow-orb-purple contact__orb-1" aria-hidden="true" />
      <div className="glow-orb glow-orb-cyan contact__orb-2" aria-hidden="true" />

      <div ref={ref} className="container">
        <div className="contact__header">
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Let&apos;s Start a&nbsp;<span className="gradient-text">Conversation</span></h2>
          <p className="section-subtitle">Tell us about your project. We respond within 24 hours.</p>
        </div>

        <div className="contact__grid">
          {/* Info Panel */}
          <div className="contact__info fade-up stagger-2">
            <div className="contact__info-items">
              {infoItems.map(({ icon, label, value, href }) => (
                <a key={label} href={href} className="contact__info-item glass-card">
                  <span className="contact__info-icon" aria-hidden="true">
                    <Icon name={icon} size={18} />
                  </span>
                  <div>
                    <p className="contact__info-label">{label}</p>
                    <p className="contact__info-value">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact__promise glass-card">
              <h3 className="contact__promise-title">Our Commitment</h3>
              <ul className="contact__promise-list">
                {['Reply within 24 hours', 'Free initial consultation', 'No pushy sales tactics', 'Honest, transparent pricing'].map((item) => (
                  <li key={item} className="contact__promise-item">
                    <Icon name="check" size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="contact__form-wrap glass-card fade-up stagger-3">
            {status === 'success' ? (
              <div className="contact__success" role="alert">
                <div className="contact__success-icon" aria-hidden="true">
                  <Icon name="check-circle" size={32} />
                </div>
                <h3>Message Sent</h3>
                <p>Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                <button className="btn btn-primary" onClick={() => setStatus('idle')}>Send Another</button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name" className="contact__label">Full Name *</label>
                    <input id="name" name="name" type="text" className={`contact__input ${errors.name ? 'contact__input--error' : ''}`} placeholder="Rahul Sharma" value={form.name} onChange={handleChange} required />
                    {errors.name && <span className="contact__error">{errors.name}</span>}
                  </div>
                  <div className="contact__field">
                    <label htmlFor="email" className="contact__label">Email *</label>
                    <input id="email" name="email" type="email" className={`contact__input ${errors.email ? 'contact__input--error' : ''}`} placeholder="rahul@company.com" value={form.email} onChange={handleChange} required />
                    {errors.email && <span className="contact__error">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="company" className="contact__label">Company</label>
                    <input id="company" name="company" type="text" className="contact__input" placeholder="Your Company" value={form.company} onChange={handleChange} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="service" className="contact__label">Service Needed</label>
                    <select id="service" name="service" className="contact__input contact__select" value={form.service} onChange={handleChange}>
                      <option value="">Select a service...</option>
                      {SERVICES_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="budget" className="contact__label">Estimated Budget</label>
                  <select id="budget" name="budget" className="contact__input contact__select" value={form.budget} onChange={handleChange}>
                    <option value="">Select budget range...</option>
                    <option value="under-5">Under ₹5 Lakh</option>
                    <option value="5-15">₹5 – 15 Lakh</option>
                    <option value="15-50">₹15 – 50 Lakh</option>
                    <option value="50+">₹50 Lakh+</option>
                  </select>
                </div>

                <div className="contact__field">
                  <label htmlFor="message" className="contact__label">Tell Us About Your Project *</label>
                  <textarea id="message" name="message" className={`contact__input contact__textarea ${errors.message ? 'contact__input--error' : ''}`} placeholder="Describe your project goals, current challenges, and what success looks like..." rows={5} value={form.message} onChange={handleChange} required />
                  {errors.message && <span className="contact__error">{errors.message}</span>}
                </div>

                {status === 'error' && errorMsg && (
                  <div className="contact__alert" role="alert">
                    {errorMsg}
                  </div>
                )}

                <button type="submit" className={`btn btn-primary contact__submit ${status === 'sending' ? 'contact__submit--sending' : ''}`} disabled={status === 'sending'}>
                  {status === 'sending' ? (<><span className="contact__spinner" aria-hidden="true" /> Sending...</>) : <>Send Message →</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
