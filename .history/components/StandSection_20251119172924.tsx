'use client';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { X } from 'lucide-react';

export default function StandSection() {
  return (
    <section id='StandSection' className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
          COMPARASION
        </button>
        <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
          Why I Stand Out
        </h1>

        {/* DESKTOP: 2 kolom */}
        <div className='grid w-full grid-cols-1 gap-6 md:grid-cols-2'>
          {/* KIRI */}
          <div
            className='rounded-xl p-4'
            style={{
              background: 'linear-gradient(to right, #9747FF, #1179FC)',
            }}
          >
            <div className='mb-4 flex flex-col items-center text-center'>
              {/* Title */}
              <div className='mb-8 text-4xl text-white'>With Me</div>

              {/* Bingkai Foto */}
              <div className='mb-6 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-white'>
                <Image
                  src='/image/hero-photo.png'
                  width={160}
                  height={160}
                  alt='Hero Foto'
                  className='object-cover'
                />
              </div>

              {/* Stand Out */}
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

          {/* KANAN */}
          <div className='rounded-xl border border-gray-300 bg-white p-4'>
            <div className='flex flex-col items-center text-center'>
              {/* Title */}
              <div className='mb-6 text-4xl font-bold text-black'>
                Another Talent
              </div>

              {/* Bingkai Foto */}
              <div className='mb-6 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-gray-300'>
                <Image
                  src='/image/profile.png'
                  width={160}
                  height={160}
                  alt='Default'
                  className='object-cover'
                />
              </div>

              {/* Stand Out */}
              <div className='flex flex-col items-center justify-center gap-3'>
                <div className='mb-2 flex items-center gap-2 text-black'>
                  <X className='h-6 w-6 text-red-600' />
                  <p className='text-xl'>Basic React Knowledge</p>
                </div>
                <div className='mb-2 flex items-center gap-2 text-black'>
                  <X className='h-6 w-6 text-red-600' />
                  <p className='text-xl'>Inconsistent Design Translation</p>
                </div>
                <div className='mb-2 flex items-center gap-2 text-black'>
                  <X className='h-6 w-6 text-red-600' />
                  <p className='text-xl'>Little to No TypeScript Knowledge</p>
                </div>
                <div className='mb-2 flex items-center gap-2 text-black'>
                  <X className='h-6 w-6 text-red-600' />
                  <p className='text-xl'>Unstructured Code</p>
                </div>
                <div className='mb-2 flex items-center gap-2 text-black'>
                  <X className='h-6 w-6 text-red-600' />
                  <p className='text-xl'>Inconsistent Responsiveness</p>
                </div>
                <div className='mb-2 flex items-center gap-2 text-black'>
                  <X className='h-6 w-6 text-red-600' />
                  <p className='text-xl'>Slow and Heavy Websites</p>
                </div>
                <div className='mb-2 flex items-center gap-2 text-black'>
                  <X className='h-6 w-6 text-red-600' />
                  <p className='text-xl'>No Design Skills</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
