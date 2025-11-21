'use client';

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

        {/* RIGHT — Text */}
        <div>
          <span className='rounded-full bg-gray-100 px-4 py-1 text-sm font-semibold'>
            ABOUT ME
          </span>

          <h2 className='mt-4 text-4xl leading-tight font-bold md:text-5xl'>
            What Do I Help?
          </h2>

          <p className='mt-6 leading-relaxed text-gray-600'>
            I am a Frontend Developer dedicated to solving problems and creating
            impactful digital experiences. By combining process-driven design
            and modern development practices, I build intuitive and responsive
            digital products that not only enhance user satisfaction but also
            drive business success.
          </p>

          <p className='mt-4 leading-relaxed text-gray-600'>
            Let’s collaborate to bring your vision to life and elevate your
            digital presence.
          </p>

          {/* Stats */}
          <div className='mt-10 grid grid-cols-2 gap-6'>
            {/* 200+ Project */}
            <div className='flex items-center gap-4 rounded-2xl border bg-white p-6 shadow-md'>
              <Image
                src='/icon/folder.png'
                width={55}
                height={55}
                alt='Project Icon'
              />
              <div>
                <h3 className='text-2xl font-bold'>200+</h3>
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
                <h3 className='text-2xl font-bold'>50+</h3>
                <p className='text-sm text-gray-500'>Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
