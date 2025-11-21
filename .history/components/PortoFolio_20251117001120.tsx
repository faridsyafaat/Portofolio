'use client';

import { motion } from 'framer-motion';

const portfolios = [
  {
    id: 1,
    image: '/image/porto1.png',
  },
  {
    id: 2,
    image: '/image/porto2.png',
  },
  {
    id: 3,
    image: '/image/porto1.png',
  },
];

export default function PortoFolio() {
  return (
    <section className='bg-white py-16'>
      <div className='custom-container mx-auto px-6'>
        <div className='mb-12 px-4 text-center'>
          {/* Portfolio Grid */}
          <div className='grid place-items-center gap-8 md:grid-cols-2 lg:grid-cols-3'>
            {portfolios.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className='overflow-hidden rounded-xl bg-white shadow-md'
              >
                <img
                  src={item.image}
                  className='h-64 w-full rounded-xl object-cover shadow-md'
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
