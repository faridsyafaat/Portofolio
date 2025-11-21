'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
      className="relative -mt-70 flex min-h-screen flex-col items-center justify-center overflow-hidden pt-20 pb-[180px] text-white before:absolute before:top-0 before:left-0 before:h-[180px] before:w-full before:bg-[url('/icon/curve-top.png')] before:bg-cover before:bg-no-repeat"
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
      {/* Konten */}
      <div className='flex flex-col items-center justify-center gap-6 text-center'>
        {/* Logo */}
        <Image src='/image/logo.png' alt='logo' width={141} height={32} />

        {/* Deskripsi */}
        <p className='mt-6 w-full text-center leading-relaxed text-gray-600'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty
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
    </section>
  );
}
