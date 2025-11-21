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
      <div className='custom-container mx-auto px-6'>
        {/* Footer */}
        <div
          className='relative z-10 flex min-h-[20px] flex-col items-center justify-center pt-20 pb-40'
          style={{
            backgroundImage: `
        linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0.7), rgba(0,0,0,0)),
        url('/image/background.png')
      `,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          {/* Logo */}
          <Image src='/image/logo.png' alt='logo' width={141} height={32} />

          {/* Deskripsi */}
          <p className='mt-6 w-full text-center leading-relaxed text-gray-600'>
            Front-End Developer with a passion for clean code and intuitive
            design. Turning ideas into functional beauty.
          </p>

          {/* Icons */}
          <div className='mt-6 flex items-center gap-6'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'>
              <FaDribbble size={28} />
            </div>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'>
              <FaInstagram size={26} />
            </div>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'>
              <FaLinkedin size={26} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
