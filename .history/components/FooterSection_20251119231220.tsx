'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className='relative'>
      {/* Lengkungan putih di atas footer */}
      <div
        className='absolute -top-24 left-0 z-20 h-[200px] w-full bg-white'
        style={{
          clipPath: 'ellipse(85% 100% at 50% 0%)', // melengkung ke bawah
        }}
      ></div>

      {/* Footer */}
      <div
        className='relative z-0 flex min-h-[500px] flex-col items-center justify-center pt-40 pb-20'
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
        <div className='relative z-0 flex min-h-[500px] flex-col items-center justify-center pt-40 pb-20'>
          {/* Logo */}
          <Image src='/image/logo.png' alt='logo' width={141} height={32} />

          {/* Deskripsi */}
          <p className='mx-auto mt-6 max-w-xl text-center text-gray-300'>
            Front-End Developer with a passion for clean code and intuitive
            design. Turning ideas into functional beauty.
          </p>

          {/* Ikon medsos */}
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
