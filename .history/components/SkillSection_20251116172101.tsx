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
      <div className='flex items-start gap-4 rounded-xl border p-4'>
        {/* KIRI: logo 90% */}
        <Image
          src='/icon/90.png'
          width={60}
          height={60}
          alt='90%'
          className='shrink-0'
        />

        {/* KANAN */}
        <div className='flex flex-col'>
          {/* Logo HTML */}
          <Image
            src='/icon/html.png'
            width={40}
            height={40}
            alt='HTML logo'
            className='mb-2'
          />

          {/* Deskripsi */}
          <p className='text-sm text-black'>
            Building the structure of web pages with semantic markup for
            accessibility.
          </p>
        </div>
      </div>

      {/* Kanan */}
    </section>
  );
}
