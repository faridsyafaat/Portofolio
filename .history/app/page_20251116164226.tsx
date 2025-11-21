import Navbar from './home/partials/navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsetSection from '@/components/SkillsetSection';

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsetSection />
    </div>
  );
}
