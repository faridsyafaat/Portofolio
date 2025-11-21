'use client';

import React, { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className='border-b py-4'>
      <button
        className='flex w-full items-center justify-between text-left'
        onClick={() => setOpen(!open)}
      >
        <span className='text-lg font-semibold'>{question}</span>
        {open ? <FiMinus /> : <FiPlus />}
      </button>

      {open && <p className='mt-2 text-gray-600'>{answer}</p>}
    </div>
  );
}
