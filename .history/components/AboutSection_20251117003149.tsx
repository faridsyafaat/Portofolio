'use client';

import Image from 'next/image';

export default function AboutSection() {
  return (
    <section
      id='about'
      className='bg-base-white relative z-10 w-full py-16 py-20'
    >
      <div className='custom-container mx-auto px-6'>
        <div className='flex flex-col gap-10 md:flex-row'>
          {/* Cards Wrapper */}
          <div
            className='grid grid-cols-1 gap-4 rounded-xl p-4 md:w-1/4'
            style={{ backgroundColor: '#F3EBFF' }}
          >
            {/* Item 1 */}
            <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
              <Image
                src='/icon/landing.png'
                width={50}
                height={50}
                alt='Landing Page icon'
                className='rounded-xl bg-blue-100 p-2'
              />
              <div className='flex flex-col'>
                <h3 className='text-lg font-semibold text-black'>
                  Landing Page
                </h3>
                <p className='text-sm text-gray-600'>5 Project</p>
              </div>
            </div>

            {/* Item 2 */}
            <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
              <Image
                src='/icon/dashboard.png'
                width={50}
                height={50}
                alt='Dashboard icon'
                className='rounded-xl bg-purple-100 p-2'
              />
              <div className='flex flex-col'>
                <h3 className='text-lg font-semibold text-black'>
                  Dashboard Saas
                </h3>
                <p className='text-sm text-gray-600'>7 Project</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className='flex items-center gap-4 rounded-lg bg-white p-2'>
              <Image
                src='/icon/company.png'
                width={50}
                height={50}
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

          {/* RIGHT — Text */}
          <div className='flex flex-col justify-start md:w-3/4'>
            <div className='w-max rounded-full border border-gray-300 bg-white px-4 py-1 text-sm font-semibold text-black transition hover:bg-gray-100'>
              ABOUT ME
            </div>

            <h2 className='mt-4 text-4xl leading-tight font-bold text-black md:text-5xl'>
              What Do I Help?
            </h2>

            <p className='mt-6 leading-relaxed text-gray-600'>
              I am a Frontend Developer dedicated to solving problems and
              creating impactful digital experiences. By combining
              process-driven design and modern development practices, I build
              intuitive and responsive digital products that not only enhance
              user satisfaction but also drive business success. Let’s
              collaborate to bring your vision to life and elevate your digital
              presence
            </p>

            <p className='mt-4 leading-relaxed text-gray-600'>
              Let’s collaborate to bring your vision to life and elevate your
              digital presence.
            </p>

            {/* Stats */}
            <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'>
              {/* 200+ Project */}
              <div className='flex items-center gap-4 rounded-2xl border bg-white p-6 shadow-md'>
                <Image
                  src='/icon/folder.png'
                  width={55}
                  height={55}
                  alt='Project Icon'
                />
                <div>
                  <h3 className='text-2xl font-bold text-black'>200+</h3>
                  <p className='text-sm text-gray-500'>Project Completed</p>
                </div>
              </div>

              {/* 50+ Clients */}
              <div className='flex items-center gap-4 rounded-2xl border bg-white p-6 shadow-md'>
                <div className='flex -space-x-3'>
                  <Image
                    src='/icon/a1.png'
                    width={40}
                    height={40}
                    alt='Client'
                    className='rounded-full border-2 border-white'
                  />
                  <Image
                    src='/icon/a2.png'
                    width={40}
                    height={40}
                    alt='Client'
                    className='rounded-full border-2 border-white'
                  />
                  <Image
                    src='/icon/a3.png'
                    width={40}
                    height={40}
                    alt='Client'
                    className='rounded-full border-2 border-white'
                  />
                  <Image
                    src='/icon/a4.png'
                    width={40}
                    height={40}
                    alt='Client'
                    className='rounded-full border-2 border-white'
                  />
                </div>
                <div>
                  <h3 className='text-2xl font-bold text-black'>50+</h3>
                  <p className='text-sm text-gray-500'>Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
