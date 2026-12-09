import Hero from '@/sections/Hero';
import IntroSection from '@/sections/IntroSection';
import ServicesSection from '@/sections/ServicesSection';
import FeaturedProjects from '@/sections/FeaturedProjects';
import CapabilitiesSection from '@/sections/CapabilitiesSection';
import ClientsSection from '@/sections/ClientsSection';
import EnquiryCTA from '@/sections/EnquiryCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServicesSection />
      <FeaturedProjects />
      <CapabilitiesSection />
      <ClientsSection />
      <EnquiryCTA />
    </>
  );
}
