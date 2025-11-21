'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FiSend } from 'react-icons/fi';

const Ready = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    services: [] as string[],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Form submitted! ✅');
  };

  // Buat array lingkaran kecil, statis agar SSR-safe
  const numCircles = 150; // banyak lingkaran
  const circles = Array.from({ length: numCircles });

  return (
    <section className='relative z-30 overflow-hidden bg-white py-16'>
      <div className='custom-container relative z-10 mx-auto justify-center px-6 text-center'>
        {/* Konten Form */}
        <div className='custom-container relative z-10 mx-auto w-[500px] justify-center px-6 text-center'>
          <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
            CONTACT
          </button>
          <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
            Get In Touch
          </h1>
          <div className='bg-base-white text-base-background rounded-2xl p-6 shadow-md sm:p-10'>
            {/* Form */}
            <div className='mb-4'>
              <label className='mb-1 block text-left text-xl text-gray-700'>
                Name
              </label>
              <input
                type='text'
                name='name'
                placeholder='Enter your name'
                value={formData.name}
                onChange={handleChange}
                className='w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400'
                required
              />
            </div>
            <div className='mb-4'>
              <label className='mb-1 block text-left text-xl text-gray-700'>
                Email
              </label>
              <input
                type='email'
                name='email'
                placeholder='Enter your email'
                value={formData.email}
                onChange={handleChange}
                className='w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400'
                required
              />
            </div>
            <div className='mb-4'>
              <label className='mb-1 block text-left text-xl text-gray-700'>
                Message
              </label>
              <textarea
                name='message'
                placeholder='Enter your message'
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className='w-full resize-none rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400'
              />
            </div>
            <Button asChild>
              <span className='flex w-full items-center gap-2'>
                <FiSend className='h-5 w-5' /> Submit
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Ellips Oval di belakang konten */}
      <div
        className='absolute bottom-0 left-1/2 z-0 flex h-[350px] w-[700px] -translate-x-1/2 -translate-y-1/3 flex-wrap items-center justify-center overflow-hidden rounded-full bg-transparent'
        style={{ clipPath: 'ellipse(70% 100% at 50% 50%)' }}
      >
        {circles.map((_, idx) => {
          // Distribusi lingkaran dalam oval: pos statis berdasarkan index
          const angle = (idx / numCircles) * Math.PI * 2; // putaran
          const radiusX = 300 * (Math.random() * 0.5 + 0.5); // horizontal radius acak
          const radiusY = 150 * (Math.random() * 0.5 + 0.5); // vertikal radius acak
          const x = Math.cos(angle) * radiusX;
          const y = Math.sin(angle) * radiusY;
          const opacity = 0.05 + (1 - Math.abs(x) / 350) * 0.2; // memudar ke kiri/kanan
          return (
            <div
              key={idx}
              className='h-3 w-3 rounded-full bg-black'
              style={{
                transform: `translate(${x}px, ${y}px)`,
                opacity,
              }}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Ready;
