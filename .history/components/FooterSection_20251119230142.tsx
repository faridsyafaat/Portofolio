'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className='relative mt-40'>
      {/* Curve Atas */}
      <div
        className='absolute top-0 left-0 h-[180px] w-full bg-white'
        style={{
          clipPath: 'ellipse(75% 100% at 50% 0%)',
        }}
      ></div>

      {/* Background Footer */}
      <div
        className='relative flex min-h-[480px] flex-col items-center justify-center pt-40 pb-20'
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
        {/* Logo */}
        <Image src='/image/logo.png' alt='logo' width={141} height={32} />

        {/* Deskripsi */}
        <p className='mt-6 w-full max-w-xl text-center leading-relaxed text-gray-300'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty.
        </p>

        {/* Icon medsos */}
        <div className='mt-6 flex items-center gap-6'>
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
    </section>
  );
}
