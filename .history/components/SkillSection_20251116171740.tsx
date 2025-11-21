import Image from 'next/image';

export default function SkillSection() {
  return (
    <section
      id='About'
      className='bg-base-white custom-container justify-center text-center'
    >
      <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
        SKILL
      </button>
      <h1 className='text-4xl font-bold text-black'>Skillset</h1>

      {/* Kiri */}
      <div className=''>
        <Image
          src='/icon/html.png'
          width={50}
          height={50}
          alt='Dashboard icon'
          className='rounded-xl bg-purple-100 p-2'
        />
        <div className='flex flex-col'>
          <Image
            src='/icon/90.png'
            width={50}
            height={50}
            alt='html'
            className=''
          />
          <p className='text-sm text-gray-600'>
            Building the structure of web pages with semantic markup for
            accessibility .
          </p>
        </div>
      </div>

      {/* Kanan */}
    </section>
  );
}
