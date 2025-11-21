'use client';
// src/components/container/PortoFolio/PortoFolio.tsx
import { motion } from 'framer-motion';

const portfolios = [
  {
    id: 1,
    title: 'Portofolio 1',
    category: 'Landing Page',
    image: '/image/porto1.png',
  },
  {
    id: 2,
    title: 'Portofolio 2',
    category: 'Landing Page',
    image: '/image/porto2.png',
  },
  {
    id: 3,
    title: 'Portofolio 3',
    category: 'Landing Page',
    image: '/image/porto3.png',
  },
];

export default function PortoFolio() {
  return (
    <section className='bg-white py-16'>
      <div className='container mx-auto px-6'>
        <div className='mb-12 px-4 text-center'>
          {/* Heading */}
          <h2 className='text-2xl leading-snug font-bold sm:text-3xl md:text-4xl'>
            {/* Mobile: 2 baris */}
            <span className='block sm:hidden'>From Vision to Launch!</span>
            <span className='block sm:hidden'>Projects We’re Proud Of</span>

            {/* Desktop: 1 baris */}
            <span className='hidden sm:inline'>
              From Vision to Launch! Projects We’re Proud Of
            </span>
          </h2>

          {/* Subheading */}
          <p className='mt-3 text-base leading-relaxed text-gray-600 sm:text-lg'>
            {/* Mobile: 2 baris */}
            <span className='block sm:hidden'>
              Take a closer look at our recent work powering
            </span>
            <span className='block sm:hidden'>
              startups, enterprises, and everything in between.
            </span>

            {/* Desktop: 1 baris */}
            <span className='hidden sm:inline'>
              Take a closer look at our recent work powering startups,
              enterprises, and everything in between.
            </span>
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
          {portfolios.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className='overflow-hidden rounded-xl bg-white shadow-md'
            >
              <img
                src={item.image}
                alt={item.title}
                className='h-auto w-full max-w-[320px] rounded-xl object-cover shadow-md'
              />
              <div className='p-4'>
                <p className='text-sm font-medium text-orange-500'>
                  {item.category}
                </p>
                <h3 className='text-lg font-semibold text-gray-800'>
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
