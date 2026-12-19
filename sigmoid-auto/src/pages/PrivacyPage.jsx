import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../hooks/useI18n';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/seo/SEO';
import './StaticPage.css';

export default function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const { routePrefix } = useI18n();

  return (
    <>
      <SEO
        title="Privacy Policy | Sigmoid Auto"
        description="Read how Sigmoid Auto Private Limited collects, uses, and protects your personal and project information."
        path="/privacy"
      />
      <Navbar />
      <main className="static-page">
        <div className="static-page__hero static-page__hero--sm">
          <div className="container static-page__hero-inner">
            <Link to={routePrefix || '/'} className="static-page__back">← Back to Home</Link>
            <h1 className="static-page__title">Privacy Policy</h1>
            <p className="static-page__meta">Last updated: May 2025 &nbsp;·&nbsp; Sigmoid Auto Private Limited</p>
          </div>
        </div>

        <div className="container static-page__content">
          <div className="legal-doc glass-card">
            <section>
              <h2>1. Introduction</h2>
              <p>Sigmoid Auto Private Limited ("Sigmoid Auto", "we", "us", or "our") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website or engage our services. Please read it carefully.</p>
            </section>
            <section>
              <h2>2. Information We Collect</h2>
              <p><strong>Information you provide directly:</strong> When you fill out our contact form, subscribe to our newsletter, or engage us for services, we collect your name, email address, company name, and project details.</p>
              <p><strong>Information collected automatically:</strong> We collect standard web log data including IP address, browser type, pages visited, and referring URLs. We use this solely for analytics and security purposes.</p>
              <p><strong>Client project data:</strong> When you engage us for AI or software development services, we may process business data you share with us. This is governed by a separate Data Processing Agreement (DPA) signed at project commencement.</p>
            </section>
            <section>
              <h2>3. How We Use Your Information</h2>
              <p>We use the information we collect to: respond to your enquiries and project requests; deliver agreed services; send relevant updates and newsletters (only with your explicit consent); improve our website and service quality; and comply with applicable legal obligations under the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.</p>
            </section>
            <section>
              <h2>4. Data Sharing</h2>
              <p>We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers (hosting, email, analytics) who are contractually bound to keep it confidential. We may disclose information if required by law or to protect our legal rights.</p>
            </section>
            <section>
              <h2>5. Data Security</h2>
              <p>We implement appropriate technical and organisational measures to protect your data against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
            </section>
            <section>
              <h2>6. Data Retention</h2>
              <p>We retain personal data only as long as necessary for the purposes described in this policy, or as required by law. Contact form submissions are retained for 24 months. Newsletter subscriber data is retained until you unsubscribe.</p>
            </section>
            <section>
              <h2>7. Your Rights</h2>
              <p>Under applicable Indian law, you have the right to access, correct, or request deletion of your personal data. To exercise these rights, contact us at <a href="mailto:privacy@sigmoidauto.com">privacy@sigmoidauto.com</a>. We will respond within 30 days.</p>
            </section>
            <section>
              <h2>8. Cookies &amp; Browser Storage</h2>
              <p>
                We use essential first-party cookies and browser storage (<code>sigmoid_cookie_consent</code>, language, and regional currency preferences) so the site functions properly in your region. When you opt in to Analytics &amp; Attribution, we set pseudonymous first-party cookies (<code>sigmoid_vid</code> and <code>sigmoid_attribution</code>) to understand referral sources, regional page visits, and inquiry attribution without selling data or tracking you across third-party sites.
              </p>
            </section>
            <section>
              <h2>9. Changes to This Policy</h2>
              <p>We may update this policy periodically. We will notify you of material changes via email or a prominent notice on our website. Continued use of our services after changes constitutes acceptance of the updated policy.</p>
            </section>
            <section>
              <h2>10. Contact</h2>
              <p>For privacy-related queries, contact our Data Protection Officer at <a href="mailto:privacy@sigmoidauto.com">privacy@sigmoidauto.com</a> or write to: Sigmoid Auto Private Limited, Bangalore, Karnataka, India.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
