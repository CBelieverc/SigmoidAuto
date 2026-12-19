import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../hooks/useI18n';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/seo/SEO';
import './StaticPage.css';

export default function TermsPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const { routePrefix } = useI18n();

  return (
    <>
      <SEO
        title="Terms of Service | Sigmoid Auto"
        description="Terms of Service governing website access and software/AI engineering engagements with Sigmoid Auto Private Limited."
        path="/terms"
      />
      <Navbar />
      <main className="static-page">
        <div className="static-page__hero static-page__hero--sm">
          <div className="container static-page__hero-inner">
            <Link to={routePrefix || '/'} className="static-page__back">← Back to Home</Link>
            <h1 className="static-page__title">Terms of Service</h1>
            <p className="static-page__meta">Last updated: May 2025 &nbsp;·&nbsp; Sigmoid Auto Private Limited</p>
          </div>
        </div>

        <div className="container static-page__content">
          <div className="legal-doc glass-card">
            <section>
              <h2>1. Acceptance of Terms</h2>
              <p>By accessing our website or engaging Sigmoid Auto Private Limited for services, you agree to be bound by these Terms of Service and all applicable laws. If you do not agree, please do not use our services.</p>
            </section>
            <section>
              <h2>2. Services</h2>
              <p>Sigmoid Auto provides AI implementation, software development, cloud solutions, data analytics, and related technology services. The specific scope, deliverables, timelines, and fees for each engagement are defined in a Statement of Work (SOW) or Service Agreement executed between the parties.</p>
            </section>
            <section>
              <h2>3. Intellectual Property</h2>
              <p><strong>Client-owned IP:</strong> Upon full payment, all custom code, models, and deliverables created specifically for your project are assigned to you, unless otherwise specified in the SOW.</p>
              <p><strong>Sigmoid Auto IP:</strong> Our internal frameworks, reusable components, tooling, and pre-trained models remain our property. We may grant you a licence to use them as part of your project.</p>
              <p><strong>Website content:</strong> All content on this website — text, graphics, logos, and code — is the property of Sigmoid Auto and may not be reproduced without written permission.</p>
            </section>
            <section>
              <h2>4. Payment Terms</h2>
              <p>Unless otherwise agreed in writing: invoices are payable within 15 days of issue; projects begin upon receipt of the agreed advance payment; late payments attract interest at 1.5% per month; and we reserve the right to pause work on accounts overdue by more than 30 days.</p>
            </section>
            <section>
              <h2>5. Confidentiality</h2>
              <p>Both parties agree to keep confidential all non-public information shared during the engagement. This obligation survives termination of the agreement by 3 years. We will sign a mutual NDA upon request before any sensitive information is shared.</p>
            </section>
            <section>
              <h2>6. Warranties and Disclaimers</h2>
              <p>We warrant that our services will be performed with reasonable skill and care. We do not warrant that AI models will be 100% accurate — all AI systems have inherent limitations. The website and its content are provided "as is" without warranties of any kind.</p>
            </section>
            <section>
              <h2>7. Limitation of Liability</h2>
              <p>To the maximum extent permitted by law, Sigmoid Auto's total liability for any claim arising from our services shall not exceed the total fees paid by you in the 3 months preceding the claim. We are not liable for indirect, incidental, or consequential damages.</p>
            </section>
            <section>
              <h2>8. Termination</h2>
              <p>Either party may terminate an engagement with 30 days' written notice. You will be invoiced for all work completed up to the termination date. Upon termination, each party will return or destroy the other's confidential information.</p>
            </section>
            <section>
              <h2>9. Governing Law</h2>
              <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Bangalore, Karnataka.</p>
            </section>
            <section>
              <h2>10. Contact</h2>
              <p>For legal queries, contact us at <a href="mailto:legal@sigmoidauto.com">legal@sigmoidauto.com</a> or write to: Sigmoid Auto Private Limited, Bangalore, Karnataka, India.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
