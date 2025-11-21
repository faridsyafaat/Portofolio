'use client';

import Image from 'next/image';
import { FaDribbble, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function ContactHero() {
  return (
    <section className="relative -mt-[2px] overflow-visible after:absolute after:top-0 after:left-0 after:z-20 after:h-[780px] after:w-full after:bg-[url('/icon/subtrans.png')] after:bg-contain after:bg-top after:bg-no-repeat after:content-['']">
      {/* BACKGROUND (absolute div supaya gampang kontrol z-index) */}
      <div
        className="pointer-events-none absolute top-0 left-0 z-0 h-[710px] w-full bg-[url('/icon/subtrans.png')] bg-contain bg-top bg-no-repeat"
        aria-hidden
      />

      {/* KONTEN */}
      <div className='relative z-10 mx-auto flex max-w-screen-lg flex-col items-center gap-6 px-6 py-10'>
        {/* LOGO */}
        <div className='flex w-full justify-center'>
          <Image
            src='/image/logo.png'
            alt='logo'
            width={141}
            height={32}
            className='block'
            priority
          />
        </div>

        {/* DESKRIPSI */}
        <p className='max-w-prose text-center leading-relaxed text-gray-600'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty.
        </p>

        {/* ELLIPSE WRAPPER - hanya untuk bagian ikon */}
        <div className='mt-4 flex w-full justify-center'>
          <div
            className='flex w-full max-w-xl items-center justify-center p-12'
            style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}
          >
            {/* ICONS */}
            <div className='flex items-center gap-6'>
              <button
                aria-label='Dribbble'
                className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'
              >
                <FaDribbble size={20} />
              </button>

              <button
                aria-label='Instagram'
                className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'
              >
                <FaInstagram size={18} />
              </button>

              <button
                aria-label='LinkedIn'
                className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-950'
              >
                <FaLinkedin size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
