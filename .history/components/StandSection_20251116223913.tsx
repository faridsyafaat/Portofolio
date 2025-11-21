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
        {/* Kiri */}
        <div className='mb-4 flex flex-col items-center text-center'>
          {/* TITLE */}
          <div className='mb-8 text-4xl text-white'>With Me</div>

          {/* CIRCLE PHOTO */}
          <div className='mb-6 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-white'>
            <Image
              src='/image/hero-photo.png'
              width={160}
              height={160}
              alt='Hero Foto'
              className='object-cover'
            />
          </div>

          {/* LIST CHECKMARK */}
          <div className='flex flex-col items-center justify-center gap-3'>
            <div className='mb-2 flex items-center gap-2'>
              <Check className='h-6 w-6 text-white' />
              <p className='text-xl text-white'>React Expert</p>
            </div>

            <div className='mb-2 flex items-center gap-2'>
              <Check className='h-6 w-6 text-white' />
              <p className='text-xl text-white'>
                Precise Website Implementation
              </p>
            </div>

            <div className='mb-2 flex items-center gap-2'>
              <Check className='h-6 w-6 text-white' />
              <p className='text-xl text-white'>TypeScript Proficiency</p>
            </div>

            <div className='mb-2 flex items-center gap-2'>
              <Check className='h-6 w-6 text-white' />
              <p className='text-xl text-white'>Clean, Maintainable Code</p>
            </div>

            <div className='mb-2 flex items-center gap-2'>
              <Check className='h-6 w-6 text-white' />
              <p className='text-xl text-white'>
                Responsive Website Development
              </p>
            </div>

            <div className='mb-2 flex items-center gap-2'>
              <Check className='h-6 w-6 text-white' />
              <p className='text-xl text-white'>Performance Optimization</p>
            </div>

            <div className='mb-2 flex items-center gap-2'>
              <Check className='h-6 w-6 text-white' />
              <p className='text-xl text-white'>
                UI Design Proficiency (Figma)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Kanan */}

      <div className='grid w-full grid-cols-1 gap-6 md:grid-cols-2'>
        {/* LEFT SIDE (gradien) */}
        <div
          className='grid grid-cols-1 gap-4 rounded-xl p-4'
          style={{
            background: 'linear-gradient(to bottom, #9747FF, #1179FC)',
          }}
        >
          {/* (isi segmen kiri kamu tetap) */}
        </div>

        {/* RIGHT SIDE (white background) */}
        <div className='grid grid-cols-1 gap-4 rounded-xl bg-white p-4'>
          <div className='flex flex-col items-center text-center'>
            {/* TITLE */}
            <div className='mb-6 text-4xl font-bold text-black'>Without Me</div>

            {/* CIRCLE ICON (contoh, bisa diganti) */}
            <div className='mb-6 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-gray-200'>
              <Image
                src='/image/hero-photo.png'
                width={160}
                height={160}
                alt='Default'
                className='object-cover'
              />
            </div>

            {/* LIST CHECKMARK / CROSS */}
            <div className='flex flex-col items-center justify-center gap-3'>
              <div className='flex items-center gap-2 text-black'>
                <Check className='h-6 w-6 text-green-500' />
                <p className='text-xl'>Slower Development</p>
              </div>

              <div className='flex items-center gap-2 text-black'>
                <Check className='h-6 w-6 text-green-500' />
                <p className='text-xl'>Inconsistent Code Quality</p>
              </div>

              <div className='flex items-center gap-2 text-black'>
                <Check className='h-6 w-6 text-green-500' />
                <p className='text-xl'>Design Mismatch</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
