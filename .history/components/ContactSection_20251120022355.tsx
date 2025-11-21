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

  return (
    <section className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <div className='custom-container relative z-10 mx-auto w-[500px] justify-center px-6 text-center'>
          <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
            CONTACT
          </button>
          <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
            Get In Touch{' '}
          </h1>
          <div className='w-[500px] rounded-2xl bg-white p-6 shadow-lg'>
            {/* Name */}
            <div className='mb-4'>
              <label className='text-semi-bold mb-1 block text-left text-xl text-neutral-950'>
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

            {/* Email */}
            <div className='mb-4'>
              <label className='text-semi-bold mb-1 block text-left text-xl text-neutral-950'>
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

            {/* Message */}
            <div className='mb-4'>
              <label className='text-semi-bold mb-1 block text-left text-xl text-neutral-950'>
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

            {/* button */}
            <Button asChild>
              <span className='flex w-full items-center gap-2'>
                <FiSend className='h-5 w-5' /> Submit
              </span>
            </Button>
          </div>
          <div className='absolute bottom-0 left-0 -z-10 h-[100px] w-full bg-cover bg-no-repeat'></div>

          <div
            className='absolute -bottom-10 left-1/2 -z-10 h-[260px] w-[520px] -translate-x-1/2'
            style={{
              /* Buletan kecil */
              backgroundImage: `radial-gradient(circle, black 2px, transparent 2px)`,
              backgroundSize: '20px 20px',

              /* Ellips */
              clipPath: 'ellipse(60% 50% at 50% 50%)',

              /* Efek pudar ke pinggir */
              maskImage:
                'radial-gradient(circle, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage:
                'radial-gradient(circle, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)',

              opacity: 0.4,
            }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Ready;
