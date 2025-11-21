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
          <div className='grid grid-cols-1 place-items-center gap-6 md:grid-cols-3'>
            {portfolios.map((item, index) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className={
                  // sembunyikan item ke-3 jika mobile
                  index === 2
                    ? 'hidden overflow-hidden rounded-xl bg-white shadow-md md:block'
                    : 'overflow-hidden rounded-xl bg-white shadow-md'
                }
              >
                <img
                  src={item.image}
                  className='h-72 w-full rounded-xl object-cover'
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
