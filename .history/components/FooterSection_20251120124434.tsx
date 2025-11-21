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
        {/* Top Row */}
        <div className='mb-20 flex w-full flex-col items-start justify-between gap-8 md:flex-row'>
          {/* Kiri Judul */}
          <div className='md:w-3/4'>
            <h1 className='text-4xl leading-tight font-extrabold md:text-5xl'>
              Hey There,
              <br /> I'm{' '}
              <span className='bg-linear-to-r from-[#7F4DFF] to-[#CFA5FF] bg-clip-text text-transparent'>
                Edwin Anderson
              </span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
