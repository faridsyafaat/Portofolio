'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FiSend } from 'react-icons/fi';

const Ready = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Form submitted!');
    console.log(formData);
  };

  return (
    <div className='mx-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-lg'>
      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <input
          type='text'
          name='name'
          placeholder='Name'
          value={formData.name}
          onChange={handleChange}
          className='rounded border px-4 py-2'
          required
        />
        <input
          type='email'
          name='email'
          placeholder='Email'
          value={formData.email}
          onChange={handleChange}
          className='rounded border px-4 py-2'
          required
        />
        <textarea
          name='message'
          placeholder='Message'
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className='rounded border px-4 py-2'
        ></textarea>
        <Button type='submit' className='mt-2'>
          Submit
        </Button>
      </form>
    </div>
  );
};

export default Ready;
