'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
      className="relative flex flex-wrap items-center gap-7 overflow-hidden pt-20 pb-[180px] text-white after:absolute after:bottom-0 after:left-0 after:h-[180px] after:w-full after:bg-[url('/icon/curve-bottom.png')] after:bg-cover after:bg-no-repeat md:pt-37"
      style={{
        backgroundImage: `
      linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0.7), rgba(0,0,0,0)), 
      url('/image/background.png')
    `,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
      }}
    >
      {/* image */}
      <Image
        src='/image/logo.png'
        alt='logo'
        width={141}
        height={32}
        className='text-center'
      />
      <p className='mt-6 text-center leading-relaxed text-gray-600'>
        Front-End Developer with a passion for clean code and intuitive design.
        Turning ideas into functional beauty
      </p>
      components/HeroSection.tsx
    </section>
  );
}
