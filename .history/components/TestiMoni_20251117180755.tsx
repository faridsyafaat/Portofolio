'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const portfolios = [
  {
    id: 1,
    image: '/icon/testimoni1.png',
  },
  {
    id: 2,
    image: '/icon/testimoni2.png',
  },
  {
    id: 3,
    image: '/icon/testimoni3.png',
  },
];

export default function PortoFolio() {
  const [page, setPage] = useState(0);

  return (
    <section className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
          TESTIMONIALS
        </button>
        <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
          What Our Clients Say
        </h1>

        {/* Portfolio Grid */}
        <div className='grid grid-cols-1 place-items-center gap-6 md:grid-cols-3'>
          {/* MOBILE → hanya 1 testi berdasarkan page */}
          <div className='w-full md:hidden'>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className='overflow-hidden rounded-xl bg-white shadow-md'
            >
              <img
                src={portfolios[page].image}
                className='h-auto w-full rounded-xl object-contain'
              />
            </motion.div>
          </div>

          {/* DESKTOP → tampilkan semua */}
          {portfolios.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className='hidden overflow-hidden rounded-xl bg-white shadow-md md:block'
            >
              <img
                src={item.image}
                className='h-auto w-full rounded-xl object-cover'
              />
            </motion.div>
          ))}
        </div>
      </div>
      {/* BUTTON NEXT / PREV */}{' '}
      <div className='mt-8 flex w-full items-center justify-center gap-4'>
        {' '}
        <Button
          variant='outline'
          className='flex h-12 w-12 items-center justify-center rounded-full text-xl text-black'
          onClick={() => setPage((prev: number) => Math.max(prev - 1, 0))}
        >
          {' '}
          ←{' '}
        </Button>{' '}
        <Button
          variant='outline'
          className='flex h-12 w-12 items-center justify-center rounded-full text-xl text-black'
          onClick={() =>
            setPage((prev: number) => Math.min(prev + 1, portfolios.length - 1))
          }
        >
          {' '}
          →{' '}
        </Button>{' '}
      </div>
    </section>
  );
}
