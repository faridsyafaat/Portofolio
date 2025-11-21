'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';
import React from 'react';

export default function FooterSection() {
  return (
    <section
      className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden pb-[180px] text-white'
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
      {/* Lengkungan huruf U */}
      <div
        className='flex w-full flex-col items-center justify-center bg-white p-12'
        style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}
      >
        {/* Logo */}
        <Image src='/image/logo.png' alt='logo' width={141} height={32} />

        {/* Deskripsi */}
        <p className='mt-6 w-full text-center leading-relaxed text-gray-600'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty.
        </p>

        {/* Icons Medsos */}
        <div className='mt-5 flex items-center gap-6'>
          <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
            <FaDribbble size={28} />
          </div>
          <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
            <FaInstagram size={26} />
          </div>
          <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
            <FaLinkedin size={26} />
          </div>
        </div>
      </div>

      {/* Logo */}
      <Image src='/image/logo.png' alt='logo' width={141} height={32} />

      {/* Deskripsi */}
      <p className='mt-6 w-full text-center leading-relaxed text-gray-600'>
        Front-End Developer with a passion for clean code and intuitive design.
        Turning ideas into functional beauty.
      </p>

      {/* Icons Medsos */}
      <div className='mt-5 flex items-center gap-6'>
        <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
          <FaDribbble size={28} />
        </div>
        <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
          <FaInstagram size={26} />
        </div>
        <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
          <FaLinkedin size={26} />
        </div>
      </div>
    </section>
  );
}
