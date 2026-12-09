import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/sections/Hero';
import IntroSection from '@/sections/IntroSection';
import ServicesSection from '@/sections/ServicesSection';
import FeaturedProject from '@/sections/FeaturedProject';
import SelectedProjects from '@/sections/SelectedProjects';
import ClientsSection from '@/sections/ClientsSection';
import WhyUs from '@/sections/WhyUs';
import Contact from '@/sections/Contact';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <IntroSection />
        <ServicesSection />
        <FeaturedProject />
        <SelectedProjects />
        <ClientsSection />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
