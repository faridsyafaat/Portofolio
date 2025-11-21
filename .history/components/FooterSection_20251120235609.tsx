'use client';

import Image from 'next/image';
import { FaDribbble, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function ContactHero() {
  return (
    <section className="relative isolate -mt-[2px] overflow-visible bg-transparent pt-15 after:absolute after:top-0 after:left-0 after:z-20 after:h-[800px] after:w-full after:bg-[url('/icon/subtrans.png')] after:bg-contain after:bg-top after:bg-no-repeat after:content-[''] md:pt-40">
      <div className='relative z-30 flex flex-col items-center'>
        {/* Logo */}
        <Image src='/image/logo.png' alt='logo' width={141} height={32} />

        {/* Deskripsi */}
        <p className='text-base-white mt-6 w-full text-center leading-relaxed'>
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
