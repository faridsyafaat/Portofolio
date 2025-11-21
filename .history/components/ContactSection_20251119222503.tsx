'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FiSend } from 'react-icons/fi';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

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

  const handleServiceChange = (service: string) => {
    setFormData((prev) => {
      const isSelected = prev.services.includes(service);
      return {
        ...prev,
        services: isSelected
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Form submitted! ✅');
  };

  return (
    <section
      className='relative flex flex-wrap items-center gap-7 overflow-hidden bg-white pt-20 pb-[180px] text-black after:absolute after:top-[40%] after:left-1/2 after:z-0 after:h-[500px] after:w-[900px] after:-translate-x-1/2 after:bg-[radial-gradient(circle,#888_2px,transparent_3px)] after:mask-[radial-gradient(ellipse_at_center,rgba(0,0,0,1),transparent_70%)] after:bg-size-[15px_15px]' // pastikan after di bawah
    >
      <div className='relative w-full text-center'>
        <div className='custom-container relative z-10 mx-auto w-[500px] justify-center px-6 text-center'>
          <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
            CONTACT
          </button>
          <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
            Get In Touch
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
                <FiSend className='h-5 w-5' />
                Submit
              </span>
            </Button>
          </div>
        </div>
        <div
          className='flex w-full flex-col items-center justify-center to-blue-950 <div
    className='flex flex-col items-center justify-center w-full bg-white p-12'
    style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}
  >
          style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}
        ></div><div
    className='flex flex-col items-center justify-center w-full bg-white p-12'
    style={{ clipPath: 'ellipse(70% 100% at 50% 0%)' }}
  >
      </div>
    </section>
  );
};

export default Ready;
