import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/seo/SEO';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import Stats from '../components/sections/Stats';
import Process from '../components/sections/Process';
import Testimonials from '../components/sections/Testimonials';
import Team from '../components/sections/Team';
import Portfolio from '../components/sections/Portfolio';
import Blog from '../components/sections/Blog';
import CTA from '../components/sections/CTA';
import EntrySprints from '../components/sections/EntrySprints';
import Contact from '../components/sections/Contact';

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://sigmoidauto.com/#organization',
      name: 'Sigmoid Auto',
      legalName: 'Sigmoid Auto Private Limited',
      url: 'https://sigmoidauto.com/',
      logo: 'https://sigmoidauto.com/apple-touch-icon.png',
      email: 'hello@sigmoidauto.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bangalore',
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://sigmoidauto.com/#service',
      name: 'Sigmoid Auto',
      url: 'https://sigmoidauto.com/',
      image: 'https://sigmoidauto.com/og-image.png',
      description:
        'Custom software development, web & mobile apps, cloud engineering, data analytics, and practical AI solutions.',
      areaServed: 'Worldwide',
      provider: { '@id': 'https://sigmoidauto.com/#organization' },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://sigmoidauto.com/#website',
      url: 'https://sigmoidauto.com/',
      name: 'Sigmoid Auto',
      publisher: { '@id': 'https://sigmoidauto.com/#organization' },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <SEO
        title="Sigmoid Auto | Custom Software & Applied AI Engineering"
        description="Custom software, web and mobile apps, cloud engineering, and practical AI solutions built around your business."
        path="/"
        jsonLd={HOME_JSON_LD}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <Testimonials />
        <Team />
        <Blog />
        <CTA />
        <EntrySprints />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
