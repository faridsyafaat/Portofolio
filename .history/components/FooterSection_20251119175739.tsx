'use client';
import { Menu, Mail } from 'lucide-react';
import Image from 'next/image';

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
        className='text-center max-md:h-9 max-md:w-35.25'
      />
      <p className='mt-6 text-center leading-relaxed text-gray-600'>
        I am a Frontend Developer dedicated to solving problems and creating
        impactful digital experiences. By combining process-driven design and
        modern development practices, I build intuitive and responsive digital
        products that not only enhance user satisfaction but also drive business
        success. Let’s collaborate to bring your vision to life and elevate your
        digital presence
      </p>
    </section>
  );
}
