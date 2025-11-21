'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
      className="relative overflow-hidden pt-[180px] pb-[120px] text-white after:absolute after:top-0 after:left-0 after:h-[200px] after:w-full after:bg-[url('/icon/subtract-trans.png')] after:bg-cover after:bg-top after:bg-no-repeat after:content-['']"
      style={{
        backgroundImage: `
      url('/image/grid-pattern.png'),
      linear-gradient(180deg, #000A12, #671AA8, #0047F0)
    `,
        backgroundSize: 'cover, cover',
        backgroundPosition: 'center, center',
        backgroundRepeat: 'no-repeat, no-repeat',
      }}
    >
      <div className='custom-container mx-auto px-6 text-center'>
        {/* Footer content */}
      </div>
    </section>
  );
}
