import Image from 'next/image';

export default function AboutSection() {
  return (
    <section
      id='about'
      className='custom-container relative z-10 w-full bg-white py-20'
    >
      {/* Cards Wrapper */}
      <div className='grid grid-cols-1 gap-8 sm:grid-cols-3'>
        {/* Card 1 */}
        <div className='flex flex-col items-start space-y-3'>
          <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100'>
            <Image
              src='/icon/landing.png'
              width={30}
              height={30}
              alt='Landing Page icon'
            />
          </div>
          <h3 className='text-lg font-semibold'>Landing Page</h3>
          <p className='text-sm text-gray-500'>5 Project</p>
        </div>

        {/* Card 2 */}
        <div className='flex flex-col items-start space-y-3'>
          <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100'>
            <Image
              src='/icon/dashboard.png'
              width={30}
              height={30}
              alt='Dashboard icon'
            />
          </div>
          <h3 className='text-lg font-semibold'>Dashboard Saas</h3>
          <p className='text-sm text-gray-500'>7 Project</p>
        </div>

        {/* Card 3 */}
        <div className='flex flex-col items-start space-y-3'>
          <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100'>
            <Image
              src='/icon/company.png'
              width={30}
              height={30}
              alt='Company Profile icon'
            />
          </div>
          <h3 className='text-lg font-semibold'>Company Profile</h3>
          <p className='text-sm text-gray-500'>12 Project</p>
        </div>
      </div>

      {/* Kanan Deskripsi */}
      <div className='mt-2 text-base text-gray-400 md:mt-8 md:w-2/4 md:text-right md:text-sm'>
        Front-End Developer with a passion for clean code and intuitive design.
        Turning ideas into functional beauty.
      </div>
    </section>
  );
}
