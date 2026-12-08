import Hero from '@/sections/Hero';
import IntroSection from '@/sections/IntroSection';
import ServicesSection from '@/sections/ServicesSection';
import FeaturedProjects from '@/sections/FeaturedProjects';
import CapabilitiesSection from '@/sections/CapabilitiesSection';
import StatsSection from '@/sections/StatsSection';
import ClientsSection from '@/sections/ClientsSection';
import EnquiryCTA from '@/sections/EnquiryCTA';
import { stats } from '@/data/company';

export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServicesSection />
      <FeaturedProjects />
      <CapabilitiesSection />
      <StatsSection stats={stats} />
      <ClientsSection />
      <EnquiryCTA />
    </>
  );
}
