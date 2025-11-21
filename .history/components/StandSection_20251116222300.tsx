'use client';
import Image from 'next/image';
import { Check } from 'lucide-react';

export default function StandSection() {
  return (
    <section
      id='About'
      className='custom-container bg-base-white justify-center py-16 text-center'
    >
      <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
        COMPARASION
      </button>
      <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
        Why I Stand Out
      </h1>

      {/* DESKTOP: 2 kolom */}
      <div
        className='grid grid-cols-1 gap-4 rounded-xl p-4 md:w-1/2'
        style={{
          background: 'linear-gradient(to bottom, #9747FF, #1179FC)',
        }}
      >
        <div className='flex flex-col items-center text-center'>
          <div className='justify center mb-2 text-center text-2xl text-white'>
            With Me
          </div>
          <div className='flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-white text-black'>
            <Image
              src='/image/hero-photo.png'
              width={50}
              height={50}
              alt='Hero Foto'
              className='object-cover'
            />
            <div className='flex flex-col items-center justify-center gap-3'>
              <div className='flex items-center gap-2'>
                <Check className='h-6 w-6 text-white' />
                <p className='text-xl text-white'>React Expert</p>
              </div>

              <div className='flex items-center gap-2'>
                <Check className='h-6 w-6 text-white' />
                <p className='text-xl text-white'>
                  Precise Website Implementation
                </p>
              </div>

              <div className='flex items-center gap-2'>
                <Check className='h-6 w-6 text-white' />
                <p className='text-xl text-white'>TypeScript Proficiency</p>
              </div>

              <div className='flex items-center gap-2'>
                <Check className='h-6 w-6 text-white' />
                <p className='text-xl text-white'>Clean, Maintainable Code</p>
              </div>

              <div className='flex items-center gap-2'>
                <Check className='h-6 w-6 text-white' />
                <p className='text-xl text-white'>
                  Responsive Website Development
                </p>
              </div>

              <div className='flex items-center gap-2'>
                <Check className='h-6 w-6 text-white' />
                <p className='text-xl text-white'>Performance Optimization</p>
              </div>

              <div className='flex items-center gap-2'>
                <Check className='h-6 w-6 text-white' />
                <p className='text-xl text-white'>
                  UI Design Proficiency (Figma)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
