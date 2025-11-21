'use client';

export default function CareerSection() {
  return (
    <section id='Career' className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <button className='rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold text-black transition hover:bg-gray-100'>
          WORK EXPERIENCE
        </button>
        <h1 className='mb-6 py-4 text-4xl font-bold text-black'>
          Profesional Career
        </h1>

        {/* Career */}
        {/* Career 1 */}
        <div className='mb-3 grid w-full grid-cols-1 gap-8 overflow-hidden rounded-xl border border-gray-200 md:grid-cols-[115px_2fr_2fr]'>
          {/* Kiri */}
          <div
            className='relative flex items-center justify-center font-semibold text-white'
            style={{
              background: 'linear-gradient(to right, #9747FF, #1179FC)',
              borderTopRightRadius: '60px',
              borderBottomRightRadius: '60px',
            }}
          >
            2021 – 2024
          </div>

          {/* TENGAH */}
          <div className='m-1/4 flex flex-col text-left'>
            <h2 className='text-xl font-bold text-black'>Frontend Developer</h2>
            <div className='flex items-center gap-2'>
              <img src='/icon/slack.png' width={35} alt='Slack' />
              <span className='font-medium text-gray-800'>Slack</span>
            </div>
          </div>

          {/* KANAN */}
          <div className='m-3/4 flex flex-col text-left'>
            <p className='text-left text-sm leading-relaxed text-gray-600'>
              Guided a team of developers in creating complex web applications.
              Spearheaded the development, increasing customer retention by 30%.
            </p>
          </div>
        </div>

        {/* Career 2 */}
        <div className='mb-3 grid w-full grid-cols-1 gap-8 overflow-hidden rounded-xl border border-gray-200 md:grid-cols-[115px_2fr_2fr]'>
          {/* Kiri */}
          <div
            className='relative flex items-center justify-center font-semibold text-white'
            style={{
              background: 'linear-gradient(to right, #9747FF, #1179FC)',
              borderTopRightRadius: '60px',
              borderBottomRightRadius: '60px',
            }}
          >
            2021 – 2024
          </div>

          {/* TENGAH */}
          <div className='m-1/4 flex flex-col text-left'>
            <h2 className='text-xl font-bold text-black'>Frontend Developer</h2>
            <div className='flex items-center gap-2'>
              <img src='/icon/slack.png' width={35} alt='Slack' />
              <span className='font-medium text-gray-800'>Slack</span>
            </div>
          </div>

          {/* KANAN */}
          <div className='m-3/4 flex flex-col text-left'>
            <p className='text-left text-sm leading-relaxed text-gray-600'>
              Guided a team of developers in creating complex web applications.
              Spearheaded the development, increasing customer retention by 30%.
            </p>
          </div>
        </div>

        {/* Career 3 */}
        <div className='mb-3 grid w-full grid-cols-1 gap-8 overflow-hidden rounded-xl border border-gray-200 md:grid-cols-[115px_2fr_2fr]'>
          {/* Kiri */}
          <div
            className='relative flex items-center justify-center font-semibold text-white'
            style={{
              background: 'linear-gradient(to right, #9747FF, #1179FC)',
              borderTopRightRadius: '60px',
              borderBottomRightRadius: '60px',
            }}
          >
            2021 – 2024
          </div>

          {/* TENGAH */}
          <div className='m-1/4 flex flex-col text-left'>
            <h2 className='text-xl font-bold text-black'>Frontend Developer</h2>
            <div className='flex items-center gap-2'>
              <img src='/icon/slack.png' width={35} alt='Slack' />
              <span className='font-medium text-gray-800'>Slack</span>
            </div>
          </div>

          {/* KANAN */}
          <div className='m-3/4 flex flex-col text-left'>
            <p className='text-left text-sm leading-relaxed text-gray-600'>
              Guided a team of developers in creating complex web applications.
              Spearheaded the development, increasing customer retention by 30%.
            </p>
          </div>
        </div>

        {/* Career 4 */}
        <div className='mb-3 grid w-full grid-cols-1 gap-8 overflow-hidden rounded-xl border border-gray-200 md:grid-cols-[115px_2fr_2fr]'>
          {/* Kiri */}
          <div
            className='relative flex items-center justify-center font-semibold text-white'
            style={{
              background: 'linear-gradient(to right, #9747FF, #1179FC)',
              borderTopRightRadius: '60px',
              borderBottomRightRadius: '60px',
            }}
          >
            2021 – 2024
          </div>

          {/* TENGAH */}
          <div className='m-1/4 flex flex-col text-left'>
            <h2 className='text-xl font-bold text-black'>Frontend Developer</h2>
            <div className='flex items-center gap-2'>
              <img src='/icon/slack.png' width={35} alt='Slack' />
              <span className='font-medium text-gray-800'>Slack</span>
            </div>
          </div>

          {/* KANAN */}
          <div className='m-3/4 flex flex-col text-left'>
            <p className='text-left text-sm leading-relaxed text-gray-600'>
              Guided a team of developers in creating complex web applications.
              Spearheaded the development, increasing customer retention by 30%.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
