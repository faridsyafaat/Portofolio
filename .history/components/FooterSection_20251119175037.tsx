'use client';
import { Menu, Mail } from 'lucide-react';
import Image from 'next/image';

export default function StandSection() {
  return (
    <section
      className="relative flex flex-wrap items-center gap-7 overflow-hidden pt-20 pb-[180px] text-white before:absolute before:top-0 before:left-0 before:h-[180px] before:w-full before:bg-[url('/icon/curve-top.png')] before:bg-cover before:bg-no-repeat after:absolute after:bottom-0 after:left-0 after:h-[180px] after:w-full after:bg-[url('/icon/curve-bottom.png')] after:bg-cover after:bg-no-repeat md:pt-37"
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
      <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
        COMPARASION
      </button>
      <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
        Why I Stand Out
      </h1>
    </section>
  );
}
