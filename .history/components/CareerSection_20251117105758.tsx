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
        <div className='flex w-full flex-row gap-6'>
          <div className='w-full'>
            <div
              className='rounded-xl p-4'
              style={{
                background: 'linear-gradient(to right, #9747FF, #1179FC)',
              }}
            >
              <h1>2021-2024</h1>
            </div>
            <div>
              <h2 className='text-lg font-semibold text-black'>
                Frontend Developer
              </h2>
              <img
                src='/icon/slack.png'
                width={50}
                height={50}
                alt='Slack Logo'
                className=''
              />

              <div className='flex flex-col'>
                <p className='text-sm text-gray-600'>
                  Guided a team of developers in creating complex web
                  applications. and Spearheaded the development , increasing
                  customer retention by 30%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
