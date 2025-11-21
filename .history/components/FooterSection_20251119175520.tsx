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
        className='max-md:h-9 max-md:w-35.25'
      />
      <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
        Why I Stand Out
      </h1>
    </section>
  );
}
