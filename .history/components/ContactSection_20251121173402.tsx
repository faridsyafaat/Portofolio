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

  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('success');
  };

  // Buat array lingkaran kecil, statis agar SSR-safe
  const numCircles = 150; // banyak lingkaran
  const circles = Array.from({ length: numCircles });

  return (
    <section
      id='contact'
      className='relative z-30 overflow-hidden bg-white bg-cover bg-center py-16'
      style={{
        backgroundImage: "url('/icon/subtrans1.png')",
      }}
    >
      <div className='custom-container relative z-10 mx-auto justify-center px-6 text-center'>
        {/* Konten Form */}
        <div className='custom-container relative z-10 mx-auto w-[500px] px-6 text-center'>
          <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
            CONTACT
          </button>
          <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
            Get In Touch
          </h1>

          <img
            src='/icon/pattern.png'
            className='top-100% pointer-events-none absolute left-[-200px] mt-60 w-[280px] -translate-y-1/5 opacity-100'
            alt='pattern-left'
          />

          <img
            src='/icon/pattern.png'
            className='top-100% pointer-events-none absolute right-[-330px] mt-60 w-[420px] -translate-y-1/5 rotate-180 opacity-100'
            alt='pattern-right'
          />

          <form onSubmit={handleSubmit}>
            <div className='bg-base-white text-base-background mt-1 rounded-2xl p-6 shadow-md sm:p-10'>
              {/* Form */}
              <div className='mb-2'>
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
              <Button type='submit' className='w-full'>
                <span className='flex w-full items-center justify-center gap-2'>
                  <FiSend className='h-5 w-5' /> Submit
                </span>
              </Button>
            </div>
          </form>
        </div>

        {status === 'success' && (
          <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
            <div className='relative w-[450px] rounded-2xl bg-white p-10 pt-16 text-center shadow-xl'>
              {/* ICON DI ATAS MENGAMBANG */}
              <img
                src='/icon/success.png'
                className='absolute -top-14 left-1/2 w-28 -translate-x-1/2'
                alt='success'
              />

              <h2 className='mt-6 mb-3 text-xl font-bold'>
                Message Sent Successfully!
              </h2>
              <p className='mb-6 text-gray-600'>
                Thank you for reaching out. I’ll get back to you as soon as
                possible
              </p>

              <button
                onClick={() => setStatus(null)}
                className='w-full rounded-full bg-linear-to-r from-purple-500 to-blue-500 py-3 font-semibold text-white'
              >
                Back to Home
              </button>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
            <div className='relative w-[450px] rounded-2xl bg-white p-10 pt-16 text-center shadow-xl'>
              {/* ICON DI ATAS MENGAMBANG */}
              <img
                src='/icon/wrong.png'
                className='absolute -top-14 left-1/2 w-28 -translate-x-1/2'
                alt='wrog'
              />

              <h2 className='mt-6 mb-3 text-xl font-bold text-red-700'>
                Oops! Something went wrong.
              </h2>
              <p className='mb-6 text-gray-600'>
                We couldn't send your message. Please try again later or contact
                us directly.
              </p>

              <button
                onClick={() => setStatus(null)}
                className='w-full rounded-full bg-linear-to-r from-purple-500 to-blue-500 py-3 font-semibold text-red-400'
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Ready;
