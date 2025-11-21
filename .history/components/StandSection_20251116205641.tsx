'use client';
import Image from 'next/image';

export default function StandSection() {
  return (
    <section
      id='About'
      className='custom-container bg-base-white justify-center text-center'
    >
      <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
        SKILL
      </button>
      <h1 className='mb-6 py-4 text-4xl font-bold text-black'>Skillset</h1>
    </section>
  );
}
