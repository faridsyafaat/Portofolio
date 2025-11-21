'use client';
import Image from 'next/image';
import { Check, X } from 'lucide-react';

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
      </div>
    </section>
  );
}
