import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import { I18nProvider } from './context/I18nContext';
import HomePage from './pages/HomePage';
import BlogListPage from './pages/BlogListPage';
import BlogPostPage from './pages/BlogPostPage';
import CareersPage from './pages/CareersPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import CookieBanner from './components/common/CookieBanner';

export default function App() {
  return (
    <BrowserRouter>
      <I18nProvider>
        <SiteDataProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* Region & language-specific routes (e.g. /de, /sa, /ar, /jp, /br, /ae) */}
            <Route path="/:region" element={<HomePage />} />
            <Route path="/:region/blog" element={<BlogListPage />} />
            <Route path="/:region/blog/:slug" element={<BlogPostPage />} />
            <Route path="/:region/careers" element={<CareersPage />} />
            <Route path="/:region/privacy" element={<PrivacyPage />} />
            <Route path="/:region/terms" element={<TermsPage />} />
          </Routes>
          <CookieBanner />
        </SiteDataProvider>
      </I18nProvider>
    </BrowserRouter>
  );
}
