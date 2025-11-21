'use client';

import FAQItem from './FAQItem';

const faqs = [
  {
    question: 'What’s your approach to front-end development?',
    answer:
      'I focus on clean, maintainable code and prioritize user experience. My approach involves close collaboration with designers to ensure exact implementation and seamless interactions across all devices.',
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
    <section className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
          QNA
        </button>
        <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
          Your Questions, Answered
        </h1>

        <div className='divide-y divide-gray-200'>
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NeedHelp;
