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
    <div className='rounded-xl border border-l-[10px] border-gray-300 border-l-[#7F4DFF] p-4 pl-6'>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between text-left text-lg font-medium transition ${isOpen ? 'text-[#7F4DFF]' : 'text-black'} `}
      >
        {question}
        {isOpen ? (
          <FiMinus className='text-[#7F4DFF]' />
        ) : (
          <FiPlus className='text-black' />
        )}
      </button>

      {isOpen && (
        <p className='mt-2 text-left text-sm text-gray-700 md:text-base'>
          {answer}
        </p>
      )}
    </div>
  );
};

export default FAQItem;
