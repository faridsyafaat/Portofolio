'use client';

import Image from 'next/image';
import { FaDribbble, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function ContactHero() {
  return (
    <section
      className='relative z-30 overflow-hidden bg-white bg-cover bg-center py-16'
      style={{
        backgroundImage: "url('/icon/subtrans2.png')",
      }}
    >
      <div className='relative z-30 flex flex-col items-center'>
        {/* Logo */}
        <Image
          src='/image/logo.png'
          alt='logo'
          width={141}
          height={32}
          className='mb-4'
        />

        {/* Deskripsi */}
        <p className='text-base-white mt-6 mb-2 w-full text-center leading-relaxed'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty.
        </p>

        <div
          className='flex w-full flex-col items-center justify-center p-12'
          style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}
        >
          <div className='mt-5 flex items-center gap-6'>
            <div className='text-base-white flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'>
              <FaDribbble size={28} />
            </div>
            <div className='text-base-white flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'>
              <FaInstagram size={26} />
            </div>
            <div className='text-base-white flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'>
              <FaLinkedin size={26} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
