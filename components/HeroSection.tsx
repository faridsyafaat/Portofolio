import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function HeroSection() {
  return (
    <section id="home"
      className="relative flex flex-wrap items-center gap-7 overflow-hidden pt-[120px] pb-[180px] text-white after:absolute after:bottom-0 after:left-0 after:h-[180px] after:w-full after:bg-[url('/icon/curve-bottom.png')] after:bg-cover after:bg-no-repeat"
      style={{
        backgroundImage: `
      url('/image/grid-pattern.png'),     /* layer 1 (pattern kotak) */
      linear-gradient(180deg, #000A12, #671AA8, #0047F0) /* layer 2 gradient */
    `,
        backgroundSize: `
      cover,
      cover
    `,
        backgroundPosition: `
      center,
      center
    `,
        backgroundRepeat: `
      no-repeat,
      no-repeat
    `,
      }}
    >
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        {/* Top Row */}
        <div className='mb-20 flex w-full flex-col items-start justify-between gap-8 md:flex-row'>
          {/* Kiri Judul */}
          <div className='md:w-3/4'>
            <h1 className='text-left text-4xl leading-tight font-extrabold md:text-5xl'>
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
        {/* Bottom Row */}
        <div className='flex w-full flex-col items-center gap-6 md:flex-row md:items-center md:justify-between'>
          {/* Icons */}
          <div className='flex items-center gap-6 md:mt-5'>
            <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
              <FaDribbble size={28} />
            </div>

            <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
              <FaInstagram size={26} />
            </div>

            <div className='flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-blue-950'>
              <FaLinkedin size={26} />
            </div>
          </div>

          {/* Foto */}
          <div>
            <Image
              src='/image/hero-photo.png'
              alt='Profil'
              width={500}
              height={500}
            />
          </div>

          {/* Scroll Down */}
          <div>
            <a href='#about' className='flex flex-col items-center'>
              <Image
                src='/icon/arrow-down.png'
                alt='Scroll Down'
                width={150}
                height={100}
              />
            </a>
          </div>
        </div>

        {/* Curve Bottom */}
        <div className='absolute bottom-0 left-0 -z-10 w-full'>
          <Image
            src='/icon/curve-bottom.png'
            alt='Curve Bottom'
            width={1920}
            height={200}
            className='w-full object-cover'
          />
        </div>
      </div>
    </section>
  );
}
