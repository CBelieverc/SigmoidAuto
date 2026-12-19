import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useRegionCurrency } from '../../hooks/useRegionCurrency';
import { useI18n } from '../../hooks/useI18n';
import { useContact } from '../../api/hooks';
import { api } from '../../api/client';
import { buildLeadSourceSummary, trackEvent } from '../../utils/cookies';
import Icon from '../ui/Icon';
import './Contact.css';

const CALL_SLOTS = [
  '10:00 AM – 12:00 PM IST',
  '12:00 PM – 3:00 PM IST',
  '3:00 PM – 6:00 PM IST',
  '6:00 PM – 8:00 PM IST',
];
const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  preferred_date: '',
  preferred_time: CALL_SLOTS[0],
  message: '',
};

const WHATSAPP_DEFAULT = '+918618268008';

export default function Contact() {
  const [mode, setMode] = useState('project');
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [errors, setErrors] = useState({});
  const ref = useScrollAnimation(0.1);
  const { data: contactInfo } = useContact();
  const { currency } = useRegionCurrency();
  const { ui, language, routePrefix } = useI18n();

  useEffect(() => {
    const onOpenCall = () => {
      setMode('call');
      setStatus('idle');
    };
    const onSelectSprint = (event) => {
      const detail = event?.detail || {};
      setMode('project');
      setStatus('idle');
      setErrors({});
      setForm((prev) => ({
        ...prev,
        service: detail.service || prev.service,
        budget: detail.budget || prev.budget,
        message: detail.message || prev.message,
      }));
    };
    window.addEventListener('sigmoid:open-call', onOpenCall);
    window.addEventListener('sigmoid:select-sprint', onSelectSprint);
    return () => {
      window.removeEventListener('sigmoid:open-call', onOpenCall);
      window.removeEventListener('sigmoid:select-sprint', onSelectSprint);
    };
  }, []);

  const phoneDisplay = contactInfo?.phone || '+91 86182 68008';
  const whatsappRaw = (contactInfo?.whatsapp || WHATSAPP_DEFAULT).replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent("Hi Sigmoid Auto, I'd like to discuss a project.")}`;
  const emailDisplay = contactInfo?.email || 'hello@sigmoidauto.com';
  const addressDisplay = contactInfo?.address || 'Bangalore, Karnataka, India';
  const externalCalUrl = contactInfo?.cal_url || import.meta.env?.VITE_CAL_URL || 'https://cal.com/sigmoidauto/15min';

  const infoItems = [
    { icon: 'mail', label: ui.contact.infoLabels.email, value: emailDisplay, href: `mailto:${emailDisplay}` },
    { icon: 'whatsapp', label: ui.contact.infoLabels.whatsapp, value: phoneDisplay, href: whatsappHref, external: true },
    { icon: 'calendar', label: ui.contact.infoLabels.bookCall, value: 'cal.com/sigmoidauto/15min', href: externalCalUrl, external: true },
    { icon: 'phone', label: ui.contact.infoLabels.phone, value: phoneDisplay, href: `tel:+${whatsappRaw}` },
    { icon: 'map-pin', label: ui.contact.infoLabels.location, value: addressDisplay, href: '#contact' },
  ];

  const todayStr = new Date().toISOString().split('T')[0];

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
    if (!form.name.trim()) next.name = ui.contact.errors.name;
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = ui.contact.errors.email;
    }
    if (mode === 'call' && !form.preferred_date) {
      next.preferred_date = ui.contact.errors.date;
    }
    if (!form.message.trim()) {
      next.message = mode === 'call' ? ui.contact.errors.messageCall : ui.contact.errors.messageProject;
    }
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
        budget: mode === 'project' ? (form.budget || null) : null,
        inquiry_type: mode,
        preferred_date: mode === 'call' ? (form.preferred_date || null) : null,
        preferred_time: mode === 'call' ? (form.preferred_time || null) : null,
        message: form.message.trim(),
        lead_source: buildLeadSourceSummary(),
        region_context: `${routePrefix || '/'} | lang=${language} | currency=${currency.code}`,
      });
      trackEvent('contact_submit', {
        inquiry_type: mode,
        service: form.service || 'unspecified',
        currency: currency.code,
        language,
      });
      setForm(INITIAL_FORM);
      setErrors({});
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err?.message || ui.contact.errors.submit);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div ref={ref} className="container">
        <div className="contact__header">
          <div className="section-label">{ui.contact.label}</div>
          <h2 className="section-title">
            {ui.contact.titlePrefix}&nbsp;<span className="gradient-text">{ui.contact.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{ui.contact.subtitle}</p>
        </div>

        <div className="contact__grid">
          <div className="contact__info fade-up stagger-2">
            <div className="contact__info-items">
              {infoItems.map(({ icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  className="contact__info-item glass-card"
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className={`contact__info-icon ${icon === 'whatsapp' ? 'contact__info-icon--whatsapp' : ''}`} aria-hidden="true">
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
              <h3 className="contact__promise-title">{ui.contact.commitmentTitle}</h3>
              <ul className="contact__promise-list">
                {ui.contact.commitments.map((item) => (
                  <li key={item} className="contact__promise-item">
                    <Icon name="check" size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="contact__form-wrap glass-card fade-up stagger-3">
            <div className="contact__tabs" role="tablist" aria-label="Contact options">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'project'}
                className={`contact__tab ${mode === 'project' ? 'contact__tab--active' : ''}`}
                onClick={() => { setMode('project'); setStatus('idle'); setErrors({}); }}
              >
                <Icon name="mail" size={15} />
                <span>{ui.contact.tabProject}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'call'}
                className={`contact__tab ${mode === 'call' ? 'contact__tab--active' : ''}`}
                onClick={() => { setMode('call'); setStatus('idle'); setErrors({}); }}
              >
                <Icon name="calendar" size={15} />
                <span>{ui.contact.tabCall}</span>
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__tab contact__tab--whatsapp"
              >
                <Icon name="whatsapp" size={15} />
                <span>{ui.contact.tabWhatsapp}</span>
              </a>
            </div>

            {status === 'success' ? (
              <div className="contact__success" role="alert">
                <div className="contact__success-icon" aria-hidden="true">
                  <Icon name="check-circle" size={32} />
                </div>
                <h3>{mode === 'call' ? ui.contact.callSuccessTitle : ui.contact.msgSuccessTitle}</h3>
                <p>{mode === 'call' ? ui.contact.callSuccessBody : ui.contact.msgSuccessBody}</p>
                <button className="btn btn-primary" onClick={() => setStatus('idle')}>
                  {ui.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                {mode === 'call' && externalCalUrl && (
                  <div className="contact__cal-banner">
                    <span>{ui.contact.calBanner}</span>
                    <a href={externalCalUrl} target="_blank" rel="noopener noreferrer" className="contact__cal-link">
                      {ui.contact.calLink}
                    </a>
                  </div>
                )}

                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name" className="contact__label">{ui.contact.fullName}</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={`contact__input ${errors.name ? 'contact__input--error' : ''}`}
                      placeholder="Rahul Sharma"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    {errors.name && <span className="contact__error">{errors.name}</span>}
                  </div>
                  <div className="contact__field">
                    <label htmlFor="email" className="contact__label">{ui.contact.email}</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`contact__input ${errors.email ? 'contact__input--error' : ''}`}
                      placeholder="rahul@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                    {errors.email && <span className="contact__error">{errors.email}</span>}
                  </div>
                </div>

                {mode === 'call' ? (
                  <div className="contact__form-row">
                    <div className="contact__field">
                      <label htmlFor="preferred_date" className="contact__label">{ui.contact.preferredDate}</label>
                      <input
                        id="preferred_date"
                        name="preferred_date"
                        type="date"
                        min={todayStr}
                        className={`contact__input ${errors.preferred_date ? 'contact__input--error' : ''}`}
                        value={form.preferred_date}
                        onChange={handleChange}
                        required
                      />
                      {errors.preferred_date && <span className="contact__error">{errors.preferred_date}</span>}
                    </div>
                    <div className="contact__field">
                      <label htmlFor="preferred_time" className="contact__label">{ui.contact.preferredTime}</label>
                      <select
                        id="preferred_time"
                        name="preferred_time"
                        className="contact__input contact__select"
                        value={form.preferred_time}
                        onChange={handleChange}
                      >
                        {CALL_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                      </select>
                    </div>
                  </div>
                ) : null}

                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="company" className="contact__label">{ui.contact.company}</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className="contact__input"
                      placeholder={ui.contact.company}
                      value={form.company}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="service" className="contact__label">{ui.contact.serviceNeeded}</label>
                    <select
                      id="service"
                      name="service"
                      className="contact__input contact__select"
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">{ui.contact.selectService}</option>
                      {ui.contact.servicesList.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                {mode === 'project' && (
                  <div className="contact__field">
                    <label htmlFor="budget" className="contact__label">{ui.contact.estimatedBudget}</label>
                    <select
                      id="budget"
                      name="budget"
                      className="contact__input contact__select"
                      value={form.budget}
                      onChange={handleChange}
                    >
                      <option value="">{ui.contact.selectBudget}</option>
                      {currency.budgets.map((b) => (
                        <option key={b.value} value={b.value}>{b.label}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="contact__field">
                  <label htmlFor="message" className="contact__label">
                    {mode === 'call' ? ui.contact.discussLabel : ui.contact.projectLabel}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={`contact__input contact__textarea ${errors.message ? 'contact__input--error' : ''}`}
                    placeholder={mode === 'call' ? ui.contact.discussPlaceholder : ui.contact.projectPlaceholder}
                    rows={mode === 'call' ? 4 : 5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                  {errors.message && <span className="contact__error">{errors.message}</span>}
                </div>

                {status === 'error' && errorMsg && (
                  <div className="contact__alert" role="alert">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  className={`btn btn-primary contact__submit ${status === 'sending' ? 'contact__submit--sending' : ''}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending'
                    ? (<><span className="contact__spinner" aria-hidden="true" /> {ui.contact.sending}</>)
                    : mode === 'call'
                      ? ui.contact.requestCall
                      : ui.contact.sendMessage}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
