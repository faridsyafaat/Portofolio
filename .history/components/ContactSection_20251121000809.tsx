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
    <section className='relative z-30 overflow-hidden bg-white py-16'>
      <div className='custom-container relative z-30 mx-auto justify-center px-6 text-center'>
        {/* isi content */}
        <div className='custom-container relative z-10 mx-auto w-[500px] justify-center px-6 text-center'>
          <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
            CONTACT
          </button>
          <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
            Get In Touch
          </h1>
          <div className='bg-base-white text-base-background rounded-2xl p-6 shadow-md sm:p-10'>
            {/* Name */}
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

            {/* Email */}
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

            {/* Message */}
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

            {/* button */}
            <Button asChild>
              <span className='flex w-full items-center gap-2'>
                <FiSend className='h-5 w-5' /> Submit
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Ellips background dengan lingkaran kecil */}
      <div className='absolute top-0 left-1/2 z-0 flex h-[400px] w-[600px] -translate-x-1/2 flex-wrap items-center justify-center gap-4 rounded-full bg-transparent opacity-30'>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className='h-4 w-4 rounded-full bg-black opacity-20'
            style={{
              transform: `translate(${Math.random() * 250 - 125}px, ${Math.random() * 150 - 75}px)`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Ready;
