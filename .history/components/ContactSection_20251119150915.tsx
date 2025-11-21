'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const servicesList = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'Cloud Solutions',
  'Software Development',
  'Other',
];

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
      className="relative flex flex-wrap items-center gap-7 overflow-hidden pt-20 pb-[180px] text-white after:absolute after:bottom-0 after:left-0 after:h-[180px] after:w-full after:bg-[url('/icon/curve-bottom.png')] after:bg-cover after:bg-no-repeat md:pt-37"
      style={{
        backgroundImage: `
      linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,0.7), rgba(0,0,0,0)), 
      url('/image/background.png')
    `,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
      }}
    >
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

          {/* Services */}
          {/* Services */}
          <div className='mb-6'>
            <label className='mb-2 block text-gray-700'>Services</label>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              {servicesList.map((service) => (
                <label
                  key={service}
                  className='flex cursor-pointer items-center space-x-2'
                >
                  <motion.input
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    type='checkbox'
                    checked={formData.services.includes(service)}
                    onChange={() => handleServiceChange(service)}
                    className='relative h-5 w-5 appearance-none rounded-md border-2 border-gray-300 transition-transform checked:border-orange-500 checked:bg-orange-500'
                    style={{
                      backgroundImage: formData.services.includes(service)
                        ? "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M6.173 12.414L2.293 8.536l1.414-1.414L6.173 9.586l6.12-6.12 1.414 1.414-7.534 7.534z'/%3E%3C/svg%3E\")"
                        : 'none',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'center',
                      backgroundSize: '70%',
                    }}
                  />
                  <span className='text-gray-700'>{service}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type='submit'
            className='relative w-full overflow-hidden rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-8 py-3 text-white shadow-md transition hover:opacity-90'
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            onClick={(e) => {
              const button = e.currentTarget;
              const ripple = document.createElement('span');
              const rect = button.getBoundingClientRect();

              const size = Math.max(rect.width, rect.height);
              ripple.style.width = ripple.style.height = `${size}px`;
              ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
              ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
              ripple.className =
                'absolute bg-white/40 rounded-full animate-ripple pointer-events-none';

              button.appendChild(ripple);

              setTimeout(() => {
                ripple.remove();
              }, 600);
            }}
          >
            Send
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default Ready;
