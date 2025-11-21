import React from 'react';
import FAQItem from './FAQItem';

const faqs = [
  {
    question: 'What services do you offer?',
    answer:
      'We provide custom web/app development, cloud solutions, UX/UI design, and more.',
  },
  {
    question: 'How do I know if this is right for my business?',
    answer:
      'We’ll analyze your business needs and ensure our solution matches your goals.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'The cost depends on the scope and complexity. We’ll provide a tailored estimate.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Timelines vary by project, but we focus on delivering efficiently with quality.',
  },
  {
    question: 'Can I start with a small project first?',
    answer:
      'Yes, we can begin with a small scope to test the collaboration before scaling up.',
  },
];

const NeedHelp = () => {
  return (
    <section className='bg-white py-20'>
      <div className='mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-3 lg:px-8'>
        {/* Left side - FAQ */}
        <div className='lg:col-span-2'>
          <h2 className='mb-2 text-3xl font-bold'>Need Help? Start Here.</h2>
          <p className='mb-8 text-gray-500'>
            Everything you need to know — all in one place.
          </p>

          <div className='divide-y divide-gray-200'>
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>

        {/* Right side - Card */}
        <div className='flex w-full max-w-xs flex-col rounded-2xl bg-orange-700 p-6 text-white shadow-lg lg:ml-auto'>
          <h3 className='mb-2 text-left text-2xl leading-snug font-semibold'>
            Let’s talk it <br /> through
          </h3>
          <p className='mb-4 text-left text-sm leading-snug'>
            Book a free consultation <br /> with our team.
          </p>
          <img
            src='/public/image/meet.png'
            alt='Consultation meeting'
            className='mb-6 rounded-xl'
          />
          <button className='w-full rounded-lg bg-black py-3 font-medium text-white transition hover:bg-gray-800'>
            Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default NeedHelp;
