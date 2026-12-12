import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Icon from '../components/ui/Icon';
import SEO from '../components/seo/SEO';
import { useJobs } from '../api/hooks';
import { api } from '../api/client';
import './StaticPage.css';


const LEVEL_COLOR = {
  'Senior':     'var(--color-primary)',
  'Mid–Senior': 'var(--color-accent)',
  'Principal':  '#B45309',
};

const STEPS = [
  { num: '01', label: 'Application Review', desc: '3–5 business days' },
  { num: '02', label: 'Async Screening',    desc: 'Loom intro + portfolio' },
  { num: '03', label: 'Technical Interview', desc: '60-min live session' },
  { num: '04', label: 'Founder Chat',        desc: 'Culture & alignment' },
  { num: '05', label: 'Offer',               desc: 'Written within 48 hrs' },
];

const FORM_INITIAL = { name: '', email: '', portfolio: '', linkedin: '', experience: '', message: '', resume: null };
const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.doc', '.docx'];

/* ── Application Modal ─────────────────────────────────────────── */
function ApplyModal({ job, onClose }) {
  const [form, setForm]         = useState(FORM_INITIAL);
  const [resumeName, setResumeName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors]     = useState({});
  const fileRef  = useRef(null);
  const firstRef = useRef(null);

  // Focus trap + close on Escape
  useEffect(() => {
    firstRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name = 'Required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.experience)   e.experience = 'Required';
    if (!form.message.trim()) e.message = 'Required';
    return e;
  };

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
    if (submitError) setSubmitError('');
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!ALLOWED_RESUME_EXTENSIONS.includes(ext)) {
      setErrors((prev) => ({ ...prev, resume: 'Please upload a PDF, DOC, or DOCX file.' }));
      return;
    }
    if (file.size > MAX_RESUME_SIZE_BYTES) {
      setErrors((prev) => ({ ...prev, resume: 'Resume file must be 5 MB or smaller.' }));
      return;
    }
    setErrors((prev) => { const n = { ...prev }; delete n.resume; return n; });
    setForm((f) => ({ ...f, resume: file }));
    setResumeName(file.name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSubmitting(true);
    setSubmitError('');
    try {
      const payload = new FormData();
      payload.append('name', form.name.trim());
      payload.append('email', form.email.trim());
      payload.append('role', job.role);
      payload.append('message', form.message.trim());
      payload.append('experience', form.experience);
      if (form.portfolio.trim()) payload.append('portfolio', form.portfolio.trim());
      if (form.linkedin.trim())  payload.append('linkedin', form.linkedin.trim());
      if (form.resume)           payload.append('resume', form.resume);

      await api.submitApplication(payload);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err?.message || 'Unable to submit your application right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={`Apply for ${job.role}`}>
      <div className="modal-panel glass-card">
        {/* Header */}
        <div className="modal-header">
          <div>
            <p className="modal-role-label">{job.dept} · {job.type}</p>
            <h2 className="modal-title">Apply — {job.role}</h2>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          {submitted ? (
            <div className="careers__success">
              <div className="careers__success-icon" aria-hidden="true">
                <Icon name="check" size={24} />
              </div>
              <h3>Application received!</h3>
              <p>We&apos;ll review and reach out to <strong>{form.email}</strong> within 3–5 business days. Thanks for your interest!</p>
              <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '0.5rem' }}>Done</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="careers__form-grid">
                <div className={`careers__field ${errors.name ? 'careers__field--error' : ''}`}>
                  <label className="careers__label" htmlFor="cf-name">Full Name <span>*</span></label>
                  <input ref={firstRef} id="cf-name" type="text" className="careers__input" placeholder="Rohan Mehta" value={form.name} onChange={(e) => handleChange('name', e.target.value)} />
                  {errors.name && <span className="careers__error">{errors.name}</span>}
                </div>

                <div className={`careers__field ${errors.email ? 'careers__field--error' : ''}`}>
                  <label className="careers__label" htmlFor="cf-email">Email Address <span>*</span></label>
                  <input id="cf-email" type="email" className="careers__input" placeholder="rohan@example.com" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
                  {errors.email && <span className="careers__error">{errors.email}</span>}
                </div>

                <div className="careers__field">
                  <label className="careers__label" htmlFor="cf-portfolio">Portfolio / GitHub URL</label>
                  <input id="cf-portfolio" type="url" className="careers__input" placeholder="https://yourportfolio.dev" value={form.portfolio} onChange={(e) => handleChange('portfolio', e.target.value)} />
                </div>

                <div className="careers__field">
                  <label className="careers__label" htmlFor="cf-linkedin">LinkedIn Profile</label>
                  <input id="cf-linkedin" type="url" className="careers__input" placeholder="https://linkedin.com/in/yourname" value={form.linkedin} onChange={(e) => handleChange('linkedin', e.target.value)} />
                </div>

                <div className={`careers__field careers__field--full ${errors.experience ? 'careers__field--error' : ''}`}>
                  <label className="careers__label" htmlFor="cf-exp">Years of Relevant Experience <span>*</span></label>
                  <div className="careers__select-wrap">
                    <select id="cf-exp" className="careers__input careers__select" value={form.experience} onChange={(e) => handleChange('experience', e.target.value)}>
                      <option value="">Select range</option>
                      <option value="0-1">Less than 1 year</option>
                      <option value="1-2">1–2 years</option>
                      <option value="2-4">2–4 years</option>
                      <option value="4-6">4–6 years</option>
                      <option value="6+">6+ years</option>
                    </select>
                    <span className="careers__select-arrow" aria-hidden="true">
                      <Icon name="chevron-down" size={15} />
                    </span>
                  </div>
                  {errors.experience && <span className="careers__error">{errors.experience}</span>}
                </div>

                <div className={`careers__field careers__field--full ${errors.resume ? 'careers__field--error' : ''}`}>
                  <label className="careers__label">Resume / CV</label>
                  <div
                    className={`careers__upload ${resumeName ? 'careers__upload--filled' : ''}`}
                    onClick={() => fileRef.current?.click()}
                    onKeyDown={(e) => e.key === 'Enter' && fileRef.current?.click()}
                    role="button" tabIndex={0} aria-label="Upload resume"
                  >
                    <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" className="careers__upload-input" onChange={handleFile} aria-hidden="true" tabIndex={-1} />
                    {resumeName ? (
                      <><span className="careers__upload-icon" aria-hidden="true"><Icon name="file-text" size={20} /></span><span className="careers__upload-filename">{resumeName}</span><span className="careers__upload-change">Change file</span></>
                    ) : (
                      <><span className="careers__upload-icon" aria-hidden="true"><Icon name="upload" size={20} /></span><span className="careers__upload-label">Drop your CV here or <u>browse</u></span><span className="careers__upload-hint">PDF, DOC, DOCX — max 5MB</span></>
                    )}
                  </div>
                  {errors.resume && <span className="careers__error">{errors.resume}</span>}
                </div>

                <div className={`careers__field careers__field--full ${errors.message ? 'careers__field--error' : ''}`}>
                  <label className="careers__label" htmlFor="cf-msg">
                    Why Sigmoid Auto? <span>*</span>
                    <span className="careers__label-hint">What excites you about this role and what would you build here?</span>
                  </label>
                  <textarea id="cf-msg" className="careers__input careers__textarea" placeholder="I've been following Sigmoid Auto's work on agentic AI pipelines and..." rows={4} value={form.message} onChange={(e) => handleChange('message', e.target.value)} />
                  {errors.message && <span className="careers__error">{errors.message}</span>}
                </div>
              </div>

              {submitError && (
                <div className="careers__submit-alert" role="alert">
                  {submitError}
                </div>
              )}

              <div className="careers__form-footer">
                <p className="careers__form-privacy">
                  Data used only for this application. Deleted after 90 days if unsuccessful. <Link to="/privacy">Privacy Policy</Link>.
                </p>
                <button type="submit" className="btn btn-primary careers__submit-btn" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Application →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Job Row ───────────────────────────────────────────────────── */
function JobRow({ job, expanded, onToggle, onApply }) {
  return (
    <div className={`careers__job glass-card ${expanded ? 'careers__job--open' : ''}`}>
      <div className="careers__job-accent" style={{ background: job.gradient }} aria-hidden="true" />
      <div className="careers__job-main">
        <div className="careers__job-summary" onClick={onToggle} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onToggle()} aria-expanded={expanded}>
          <div className="careers__job-top">
            <div className="careers__job-tags">
              <span className="tag">{job.dept}</span>
              <span className="careers__job-level" style={{ color: LEVEL_COLOR[job.level] ?? 'var(--text-muted)' }}>{job.level}</span>
              <span className="careers__job-exp"><Icon name="clock" size={13} /> {job.exp}</span>
            </div>
            <span className="careers__job-location">{job.type}</span>
          </div>
          <div className="careers__job-summary-row">
            <div>
              <h3 className="careers__job-title">{job.role}</h3>
              <p className="careers__job-desc">{job.desc}</p>
              <div className="careers__job-skills">
                {job.skills.map((s) => <span key={s} className="careers__skill-tag">{s}</span>)}
              </div>
            </div>
            <span className="careers__job-chevron" aria-hidden="true">
              <Icon name="chevron-down" size={16} />
            </span>
          </div>
        </div>

        <div className="careers__job-expand" aria-hidden={!expanded}>
          <div className="careers__job-details">
            <div className="careers__detail-col">
              <h4 className="careers__detail-heading">What you&apos;ll do</h4>
              <ul className="careers__detail-list">
                {job.responsibilities.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <div className="careers__detail-col">
              <h4 className="careers__detail-heading">What we need</h4>
              <ul className="careers__detail-list">
                {job.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <div className="careers__job-apply-row">
              <button className="btn btn-primary" onClick={() => onApply(job)}>Apply for this Role →</button>
              <span className="careers__apply-note">Takes about 5 minutes · No login required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────────── */
export default function CareersPage() {
  const [activeJob, setActiveJob]       = useState(null);
  const [expandedRole, setExpandedRole] = useState(null);
  const handleApply  = useCallback((job) => setActiveJob(job), []);
  const handleClose  = useCallback(() => setActiveJob(null), []);
  const handleToggle = useCallback((role) => setExpandedRole((prev) => prev === role ? null : role), []);

  const { data: jobs, loading: jobsLoading } = useJobs();
  const openings = useMemo(() => jobs ?? [], [jobs]);

  const careersJsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Careers at Sigmoid Auto',
    url: 'https://sigmoidauto.com/careers',
    mainEntity: openings.map((job) => ({
      '@type': 'JobPosting',
      title: job.role,
      description: job.desc,
      employmentType: 'FULL_TIME',
      hiringOrganization: {
        '@type': 'Organization',
        name: 'Sigmoid Auto',
        sameAs: 'https://sigmoidauto.com',
      },
      jobLocationType: 'TELECOMMUTE',
      applicantLocationRequirements: {
        '@type': 'Country',
        name: 'India',
      },
    })),
  }), [openings]);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <SEO
        title="Careers | Sigmoid Auto — Join Our Engineering Team"
        description="Remote-first engineering and applied AI roles at Sigmoid Auto. Ship production software, mobile apps, cloud infrastructure, and AI systems."
        path="/careers"
        jsonLd={careersJsonLd}
      />
      <Navbar />
      <main className="static-page">
        {/* Hero */}
        <div className="static-page__hero careers-hero">
          <div className="grid-bg" aria-hidden="true" />
          <div className="glow-orb glow-orb-purple" style={{ width: 600, height: 600, top: -150, right: -150, opacity: 0.2 }} aria-hidden="true" />
          <div className="glow-orb" style={{ width: 400, height: 400, bottom: -100, left: -80, opacity: 0.12, background: 'radial-gradient(circle, var(--cyan) 0%, transparent 70%)' }} aria-hidden="true" />
          <div className="container static-page__hero-inner">
            <Link to="/" className="static-page__back">← Back to Home</Link>
            <span className="section-label">We&apos;re Hiring</span>
            <h1 className="static-page__title">
              Build the Future of AI<br /><span className="gradient-text">With Us</span>
            </h1>
            <p className="static-page__subtitle">
              A small, high-output team that ships production AI for real businesses. No bureaucracy, no busywork — just craft, ownership, and work that actually matters.
            </p>
            <div className="careers-hero__badges">
              <span className="careers-badge"><Icon name="globe" size={14} /> Remote-First</span>
              <span className="careers-badge"><Icon name="shield-check" size={14} /> High Ownership</span>
              <span className="careers-badge"><Icon name="rocket" size={14} /> Ships to Production</span>
              <span className="careers-badge"><Icon name="award" size={14} /> Competitive Pay</span>
            </div>
          </div>
        </div>

        <div className="container static-page__content">
          {/* Why section */}
          <section className="careers__why">
            <h2 className="careers__section-heading">Why Sigmoid Auto?</h2>
            <div className="careers__perks">
              {[
                { icon: 'rocket',     title: 'Ship Real Things',       desc: 'Every project goes to production. No internal tools nobody uses, no endless prototypes.' },
                { icon: 'cpu',        title: 'Learn Constantly',       desc: 'Work across ML, cloud, mobile, and data. Generalists and deep specialists both thrive.' },
                { icon: 'globe',      title: 'Remote-First',           desc: 'Work from anywhere in India. Async-friendly with optional Bangalore meetups.' },
                { icon: 'award',      title: 'Competitive Pay',        desc: 'Market-rate salaries with performance bonuses. We share the upside with the team.' },
                { icon: 'book-open',  title: '₹50k Learning Budget',   desc: 'Per year for courses, books, conferences, and certifications. No approval process.' },
                { icon: 'git-branch', title: 'Flat Structure',         desc: 'Ideas win on merit. You talk directly to founders from day one. Zero politics.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="careers__perk glass-card">
                  <span className="careers__perk-icon" aria-hidden="true">
                    <Icon name={icon} size={20} />
                  </span>
                  <h3 className="careers__perk-title">{title}</h3>
                  <p className="careers__perk-desc">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Openings */}
          <section className="careers__openings">
            <div className="careers__openings-header">
              <h2 className="careers__section-heading" style={{ margin: 0 }}>Open Roles</h2>
              {!jobsLoading && (
                <span className="careers__openings-count">
                  {openings.length} {openings.length === 1 ? 'position' : 'positions'}
                </span>
              )}
            </div>

            {jobsLoading ? (
              <div className="careers__list">
                {[1, 2].map((i) => (
                  <div key={i} className="careers__job glass-card careers__job--skeleton">
                    <div className="careers__job-accent" style={{ background: 'var(--border)' }} />
                    <div className="careers__job-main" style={{ padding: '1.5rem 1.75rem' }}>
                      <div className="skeleton skeleton--line skeleton--line-sm" style={{ width: '20%' }} />
                      <div className="skeleton skeleton--title" style={{ marginTop: '0.75rem', width: '40%' }} />
                      <div className="skeleton skeleton--line" style={{ marginTop: '0.5rem', width: '80%' }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : openings.length === 0 ? (
              <div className="careers__empty glass-card">
                <div className="careers__empty-icon" aria-hidden="true">
                  <Icon name="compass" size={28} />
                </div>
                <h3 className="careers__empty-title">No open roles right now</h3>
                <p className="careers__empty-desc">
                  We&apos;re not actively hiring at the moment, but we&apos;re always interested in exceptional people. Send us an open application — if there&apos;s a fit, we&apos;ll reach out.
                </p>
                <a href="mailto:careers@sigmoidauto.com?subject=Open Application" className="btn btn-primary">
                  Send an Open Application
                </a>
              </div>
            ) : (
              <div className="careers__list">
                {openings.map((job) => (
                  <JobRow
                    key={job.role}
                    job={job}
                    expanded={expandedRole === job.role}
                    onToggle={() => handleToggle(job.role)}
                    onApply={handleApply}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Hiring process */}
          <section className="careers__process-section">
            <h2 className="careers__section-heading">Our Hiring Process</h2>
            <div className="careers__process-steps glass-card">
              {STEPS.map((s, i) => (
                <div key={s.num} className="careers__process-step">
                  <div className="careers__process-num">{s.num}</div>
                  {i < STEPS.length - 1 && <div className="careers__process-line" aria-hidden="true" />}
                  <div className="careers__process-info">
                    <span className="careers__process-label">{s.label}</span>
                    <span className="careers__process-desc">{s.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Open Application CTA */}
          <div className="careers__cta glass-card">
            <div className="careers__cta-glow" aria-hidden="true" />
            <div className="careers__cta-inner">
              <span className="section-label">Always Open</span>
              <h2>Don&apos;t See Your Role?</h2>
              <p>We hire for talent, not just open positions. Send your CV and a note about what you&apos;d love to build. If you&apos;re exceptional, we&apos;ll find the right spot.</p>
              <a href="mailto:careers@sigmoidauto.com?subject=Open Application" className="btn btn-primary">
                Send an Open Application
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {activeJob && <ApplyModal job={activeJob} onClose={handleClose} />}
    </>
  );
}
