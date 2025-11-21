import Image from 'next/image';

export default function AboutSection() {
  return (
     <section id='about' className='relative z-10 w-full bg-white py-20'>
      <div className='mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 px-6 md:grid-cols-2 md:px-12 lg:px-20'>
      {/* Top Row */}
      <div className='mb-20 flex w-full flex-col items-start justify-between gap-8 md:flex-row'>
        {/* Kiri Judul */}
        <div className='md:w-3/4'>
          <h1 className='text-4xl leading-tight font-extrabold md:text-5xl'>
            Hey There,
            <br /> I'm{' '}
            <span className='bg-linear-to-r from-[#7F4DFF] to-[#CFA5FF] bg-clip-text text-transparent'>
              Edwin Anderson
            </span>
          </h1>
        </div>

        {/* Kanan Deskripsi */}
        <div className='mt-2 text-base text-gray-400 md:mt-8 md:w-2/4 md:text-right md:text-sm'>
          Front-End Developer with a passion for clean code and intuitive
          design. Turning ideas into functional beauty.
        </div>
      </div>
    </section>
  );
}
