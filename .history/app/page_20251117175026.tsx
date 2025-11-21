import Navbar from './home/partials/navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillSection from '@/components/SkillSection';
import StandSection from '@/components/StandSection';
import PortoFolio from '@/components/PortoFolio';
import CareerSection from '@/components/CareerSection';
import TestiSection from '@/components/TestiSection';

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillSection />
      <StandSection />
      <PortoFolio />
      <CareerSection />
      <Testimoni />
    </div>
  );
}
