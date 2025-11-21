'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function SkillSection() {
  return (
    <section
      id='About'
      className='bg-base-white custom-container justify-center text-center'
    >
      <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
        SKILL
      </button>
      <h1 className='mb-6 py-4 text-4xl font-bold text-black'>Skillset</h1>

      <div className='grid grid-cols-3 gap-6 md:grid-cols-2'>
        {/* Kiri */}
        {/*Skill-1 */}
        <div className='mb-2 flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'>
          <Image
            src='/icon/90.png'
            width={70}
            height={70}
            alt='90%'
            className='shrink-0'
          />

          <div className='flex flex-col'>
            <Image
              src='/icon/html.png'
              width={60}
              height={45}
              alt='HTML logo'
              className='mb-4'
            />

            <p className='text-left text-sm leading-tight text-black'>
              Building the structure of web pages with semantic markup for
              accessibility.
            </p>
          </div>
        </div>

        {/*Skill-2 */}
        <div className='mb-2 flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'>
          <Image
            src='/icon/90.png'
            width={70}
            height={70}
            alt='90%'
            className='shrink-0'
          />

          <div className='flex flex-col'>
            <Image
              src='/icon/monggo.png'
              width={60}
              height={45}
              alt='Java logo'
              className='mb-4'
            />

            <p className='text-left text-sm leading-tight text-black'>
              Building the structure of web pages with semantic markup for
              accessibility.
            </p>
          </div>
        </div>

        {/*Skill-3 */}
        <div className='flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'>
          <Image
            src='/icon/90.png'
            width={70}
            height={70}
            alt='90%'
            className='shrink-0'
          />

          <div className='flex flex-col'>
            <Image
              src='/icon/java.png'
              width={60}
              height={45}
              alt='React logo'
              className='mb-4'
            />

            <p className='text-left text-sm leading-tight text-black'>
              Building the structure of web pages with semantic markup for
              accessibility.
            </p>
          </div>
        </div>

        {/* Kanan */}
        {/*Skill-4 */}
        <div className='mb-2 flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'>
          <Image
            src='/icon/90.png'
            width={70}
            height={70}
            alt='90%'
            className='shrink-0'
          />

          <div className='flex flex-col'>
            <Image
              src='/icon/docker.png'
              width={60}
              height={45}
              alt='Monggo logo'
              className='mb-4'
            />

            <p className='text-left text-sm leading-tight text-black'>
              Building the structure of web pages with semantic markup for
              accessibility.
            </p>
          </div>
        </div>

        {/*Skill-5 */}
        <div className='mb-2 flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'>
          <Image
            src='/icon/90.png'
            width={70}
            height={70}
            alt='90%'
            className='shrink-0'
          />

          <div className='flex flex-col'>
            <Image
              src='/icon/react.png'
              width={60}
              height={45}
              alt='Java logo'
              className='mb-4'
            />

            <p className='text-left text-sm leading-tight text-black'>
              Building the structure of web pages with semantic markup for
              accessibility.
            </p>
          </div>
        </div>

        {/*Skill-6 */}
        <div className='flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'>
          <Image
            src='/icon/90.png'
            width={70}
            height={70}
            alt='90%'
            className='shrink-0'
          />

          <div className='flex flex-col'>
            <Image
              src='/icon/type.png'
              width={60}
              height={45}
              alt='React logo'
              className='mb-4'
            />

            <p className='text-left text-sm leading-tight text-black'>
              Building the structure of web pages with semantic markup for
              accessibility.
            </p>
          </div>
        </div>
      </div>
      <div className='grid grid-cols-3 gap-6 md:grid-cols-2'>
        {/* semua skill card di sini */}
      </div>

      {/* Tombol panah */}
      <div className='mt-6 flex w-full justify-center'>
        <div className='flex items-center justify-center gap-4'>
          <Button
            variant='outline'
            className='flex h-12 w-12 items-center justify-center rounded-full text-xl text-black'
          >
            ←
          </Button>

          <Button
            variant='outline'
            className='flex h-12 w-12 items-center justify-center rounded-full text-xl text-black'
          >
            →
          </Button>
        </div>
      </div>
    </section>
  );
}
