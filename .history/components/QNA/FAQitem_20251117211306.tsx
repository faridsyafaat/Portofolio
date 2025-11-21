'use client';

import React, { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='py-4'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='flex w-full items-center justify-between text-left text-lg font-medium text-black'
      >
        {question}
        {isOpen ? (
          <FiMinus className='text-black' />
        ) : (
          <FiPlus className='text-black' />
        )}
      </button>

      {isOpen && (
        <p className='mt-2 text-sm text-black text-gray-700 md:text-base'>
          {answer}
        </p>
      )}
    </div>
  );
};

export default FAQItem;
