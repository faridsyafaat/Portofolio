'use client';

import FAQItem from './FAQItem';

const faqs = [
  {
    question: 'What’s your approach to front-end development ?',
    answer:
      'I focus on clean, maintainable code and prioritize user experience. My approach involves close collaboration with designers to ensure exact implementation and seamless interactions across all devices.',
  },
  {
    question: 'How do you ensure websites load quickly and efficiently ? ',
    answer:
      'I ensure fast load times by optimizing images, using caching, minimizing code, and loading only essential resources first.',
  },
  {
    question: 'What kind of projects do you specialize in ?',
    answer:
      'I specialize in building modern, responsive web applications, landing pages, and custom UI/UX-focused websites.',
  },
  {
    question: 'How do you handle project deadlines ?',
    answer:
      'I handle project deadlines by planning clearly, setting realistic milestones, and maintaining consistent communication to ensure everything stays on track.',
  },
  {
    question: 'What technologies do you use ?',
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
