import Image from 'next/image';

export default function AboutSection() {
  return (
    <section
      id='about'
      className='custom-container bg-base-white relative z-10 w-full py-20'
    >
      {/* Cards Wrapper */}
      <div
        className='grid grid-cols-1 gap-4 rounded-xl p-4 md:w-1/4'
        style={{ backgroundColor: '#F3EBFF' }}
      >
        {/* Item 1 */}
        <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
          <Image
            src='/icon/landing.png'
            width={40}
            height={40}
            alt='Landing Page icon'
            className='rounded-xl bg-blue-100 p-2'
          />
          <div className='flex flex-col'>
            <h3 className='text-lg font-semibold text-black'>Landing Page</h3>
            <p className='text-sm text-gray-600'>5 Project</p>
          </div>
        </div>

        {/* Item 2 */}
        <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
          <Image
            src='/icon/dashboard.png'
            width={40}
            height={40}
            alt='Dashboard icon'
            className='rounded-xl bg-purple-100 p-2'
          />
          <div className='flex flex-col'>
            <h3 className='text-lg font-semibold text-black'>Dashboard Saas</h3>
            <p className='text-sm text-gray-600'>7 Project</p>
          </div>
        </div>

        {/* Item 3 */}
        <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
          <Image
            src='/icon/company.png'
            width={40}
            height={40}
            alt='Company icon'
            className='rounded-xl bg-pink-100 p-2'
          />
          <div className='flex flex-col'>
            <h3 className='text-lg font-semibold text-black'>
              Company Profile
            </h3>
            <p className='text-sm text-gray-600'>12 Project</p>
          </div>
        </div>
      </div>

      {/* Kanan Deskripsi */}
      <div className='mt-2 text-base text-gray-400 md:mt-8 md:w-3/4 md:text-right md:text-sm'>
        Front-End Developer with a passion for clean code and intuitive design.
        Turning ideas into functional beauty.
      </div>
    </section>
  );
}
