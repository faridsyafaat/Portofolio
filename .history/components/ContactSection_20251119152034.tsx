'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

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
    <section className="relative flex flex-wrap items-center gap-7 overflow-hidden bg-white pt-20 pb-[180px] text-black after:absolute after:bottom-0 after:left-0 after:h-[180px] after:w-full after:bg-[url('/icon/curve-bottom.png')] after:bg-cover after:bg-no-repeat md:pt-37">
      <motion.div
        className='w-full max-w-3xl'
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.2 }}
      >
        {/* Heading */}
        <motion.div
          className='mb-10 text-center'
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
        >
          <h2 className='text-2xl font-bold text-gray-800 sm:text-3xl'>
            Ready to Start? Let’s Talk.
          </h2>
          <p className='mt-2 text-sm text-gray-500 sm:text-base'>
            Tell us what you need, and we’ll get back to you soon.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className='rounded-2xl bg-white p-6 shadow-md sm:p-10'
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
        >
          {/* Name */}
          <div className='mb-4'>
            <label className='mb-1 block text-gray-700'>Name</label>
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
            <label className='mb-1 block text-gray-700'>Email</label>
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
            <label className='mb-1 block text-gray-700'>Message</label>
            <textarea
              name='message'
              placeholder='Enter your message'
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className='w-full resize-none rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-orange-400'
            />
          </div>

          <Button asChild className='item-center hidden lg:flex'>
            <Link href='#contact'>
              <Mail size={14} className='mr-2 translate-y-px' />
              Hire Me
            </Link>
          </Button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default Ready;
