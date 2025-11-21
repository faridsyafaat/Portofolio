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
      'I work with modern web technologies like Next.js, React, Tailwind CSS, and Node.js to build fast and reliable applications.',
  },
];

const NeedHelp = () => {
  return (
    <section id='faq' className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
          QNA
        </button>
        <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
          Your Questions, Answered
        </h1>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-1'>
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NeedHelp;
