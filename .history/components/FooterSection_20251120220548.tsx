'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className="relative -mt-[2px] overflow-visible after:absolute after:top-0 after:left-0 after:z-0 after:h-[710px] after:w-full after:bg-[url('/icon/subtrans.png')] after:bg-contain after:bg-top after:bg-no-repeat after:content-['']">
      {/* WRAPPER AGAR KONTEN DI DEPAN */}
      <div className='mb-20px relative z-10 flex flex-col items-center'>
        {/* Logo */}
        <Image
          src='/image/logo.png'
          alt='logo'
          width={141}
          height={32}
          className='mt-4'
        />

        {/* Deskripsi */}
        <p className='mt-6 w-full max-w-md text-center leading-relaxed text-gray-600'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty.
        </p>

        {/* Ellipse Wrapper */}
        <div
          className='flex w-full flex-col items-center justify-center p-12'
          style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}
        >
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
      </div>
    </section>
  );
}
