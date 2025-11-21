'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
      className="relative flex flex-wrap items-center gap-7 overflow-hidden pt-[120px] pb-[180px] text-white before:absolute before:bottom-0 before:left-0 before:h-[180px] before:w-full before:bg-[url('/icon/curve-bottom.png')] before:bg-cover before:bg-no-repeat"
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
      <div className='custom-container mx-auto justify-center px-6 text-center'></div>
    </section>
  );
}
