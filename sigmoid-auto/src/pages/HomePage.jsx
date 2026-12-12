import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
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
import Contact from '../components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <Team />
        <Portfolio />
        <Blog />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
