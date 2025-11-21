import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id='about' className='relative z-10 w-full bg-white py-20'>
      <div className='mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 px-6 md:grid-cols-2 md:px-12 lg:px-20'>
        {/* LEFT — Cards */}
        <div className='space-y-6'>
          {/* Card Item */}
          <div className='flex items-center gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg'>
            <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100'>
              <Image
                src='/icon/landing.png'
                width={30}
                height={30}
                alt='Landing Page icon'
              />
            </div>
            <div>
              <h3 className='text-lg font-semibold'>Landing Page</h3>
              <p className='text-sm text-gray-500'>5 Project</p>
            </div>
          </div>

          <div className='flex items-center gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg'>
            <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100'>
              <Image
                src='/icon/dashboard.png'
                width={30}
                height={30}
                alt='Dashboard icon'
              />
            </div>
            <div>
              <h3 className='text-lg font-semibold'>Dashboard Saas</h3>
              <p className='text-sm text-gray-500'>7 Project</p>
            </div>
          </div>

          <div className='flex items-center gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg'>
            <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100'>
              <Image
                src='/icon/company.png'
                width={30}
                height={30}
                alt='Company Profile icon'
              />
            </div>
            <div>
              <h3 className='text-lg font-semibold'>Company Profile</h3>
              <p className='text-sm text-gray-500'>12 Project</p>
            </div>
          </div>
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
