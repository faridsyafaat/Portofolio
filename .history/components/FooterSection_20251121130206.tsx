'use client';

'use client';

import Image from 'next/image';
import { FaDribbble, FaInstagram, FaLinkedin } from 'react-icons/fa';
import Ready from './Ready'; // import Ready Section (form)

export default function FooterSection() {
  return (
    <section
      className='relative overflow-visible bg-white bg-cover bg-center py-16'
      style={{
        backgroundImage: "url('/icon/subtrans2.png')",
      }}
    >
      {/* Background dengan clip-path */}
      <div
        className='absolute inset-0 z-0'
        style={{
          clipPath: 'ellipse(70% 100% at 50% 0%)',
          backgroundColor: '#1E40AF',
        }}
      ></div>

      <div className='relative z-10 flex flex-col items-center'>
        {/* Logo */}
        <Image
          src='/image/logo.png'
          alt='logo'
          width={206}
          height={48}
          className='mb-5'
        />

        {/* Deskripsi */}
        <p className='mt-6 w-full max-w-2xl text-center leading-relaxed text-white'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty.
        </p>

        {/* Social Icons */}
        <div className='mt-8 flex items-center gap-6'>
          <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950 text-white'>
            <FaDribbble size={28} />
          </div>
          <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950 text-white'>
            <FaInstagram size={28} />
          </div>
          <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950 text-white'>
            <FaLinkedin size={28} />
          </div>
        </div>

        {/* Form Ready Section */}
        <div className='relative z-20 mt-16 w-full'>
          <Ready />
        </div>
      </div>
    </section>
  );
}
