import Navbar from './home/partials/navbar';
import Navbar from '@/components/Navbar';

import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillSection from '@/components/SkillSection';
import StandSection from '@/components/StandSection';
import PortoFolio from '@/components/PortoFolio';
import CareerSection from '@/components/CareerSection';
import TestiMoni from '@/components/TestiMoni';
import NeedHelp from '@/components/QNA/NeedHelp';
import ContactSection from '@/components/ContactSection';
import FooterSection from '@/components/FooterSection';

export default function Home() {
  return (
    <div>
      <Navbar />

      <section id='home'>
        <HeroSection />
      </section>

      <section id='about'>
        <AboutSection />
      </section>

      <section id='skill'>
        <SkillSection />
      </section>

      <section id='stand'>
        <StandSection />
      </section>

      <section id='project'>
        <PortoFolio />
      </section>

      <section id='career'>
        <CareerSection />
      </section>

      <section id='testimoni'>
        <TestiMoni />
      </section>

      <section id='faq'>
        <NeedHelp />
      </section>

      <section id='contact'>
        <ContactSection />
      </section>

      <FooterSection />
    </div>
  );
}
