'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function SkillSection() {
  const [page, setPage] = useState(0);

  const skills = [
    { icon: '/icon/html.png', desc: 'Building the structure of web pages.' },
    { icon: '/icon/monggo.png', desc: 'Building backend structure.' },
    { icon: '/icon/java.png', desc: 'Java programming skill.' },
    { icon: '/icon/docker.png', desc: 'Containerizing applications.' },
    { icon: '/icon/react.png', desc: 'Frontend React development.' },
    { icon: '/icon/type.png', desc: 'Typescript for type safety.' },
  ];

  // Bagi menjadi per 3 item (untuk slider mobile)
  const slides = [skills.slice(0, 3), skills.slice(3, 6)];

  return (
    <section
      id='About'
      className='custom-container bg-base-white justify-center text-center'
    >
      <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
        SKILL
      </button>
      <h1 className='mb-6 py-4 text-4xl font-bold text-black'>Skillset</h1>

      {/* DESKTOP: 2 kolom */}
      <div className='hidden gap-6 md:grid md:grid-cols-2'>
        {skills.map((skill, i) => (
          <div
            key={i}
            className='mb-2 flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'
          >
            <Image
              src='/icon/90.png'
              width={70}
              height={70}
              alt='90%'
              className='shrink-0'
            />

            <div className='flex flex-col'>
              <Image
                src={skill.icon}
                width={60}
                height={45}
                alt='logo'
                className='mb-4'
              />

              <p className='text-left text-sm leading-tight text-black'>
                {skill.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* MOBILE SLIDER WITH LEFT–RIGHT ANIMATION */}
      <div className='relative h-auto overflow-hidden md:hidden'>
        {slides.map((group, idx) => (
          <div
            key={idx}
            className={`absolute top-0 left-0 w-full transition-transform duration-500 ${page === idx ? 'translate-x-0' : page < idx ? 'translate-x-full' : '-translate-x-full'} `}
          >
            {/* 3 item dalam 1 halaman */}
            {group.map((skill, i) => (
              <div
                key={i}
                className='mb-3 flex items-start gap-4 rounded-xl border-2 border-gray-100 p-4'
              >
                <Image
                  src='/icon/90.png'
                  width={70}
                  height={70}
                  alt='90%'
                  className='shrink-0'
                />

                <div className='flex flex-col'>
                  <Image
                    src={skill.icon}
                    width={60}
                    height={45}
                    alt='logo'
                    className='mb-4'
                  />

                  <p className='text-left text-sm leading-tight text-black'>
                    {skill.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* NAV BUTTONS */}
        <div className='relative z-10 mt-4 flex w-full items-center justify-center gap-4'>
          <Button
            variant='outline'
            className='flex h-12 w-12 items-center justify-center rounded-full text-xl text-black'
            onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          >
            ←
          </Button>

          <Button
            variant='outline'
            className='flex h-12 w-12 items-center justify-center rounded-full text-xl text-black'
            onClick={() =>
              setPage((prev) => Math.min(prev + 1, slides.length - 1))
            }
          >
            →
          </Button>
        </div>
      </div>
    </section>
  );
}
