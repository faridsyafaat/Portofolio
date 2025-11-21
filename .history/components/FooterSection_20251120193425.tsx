'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
      className="relative flex flex-wrap items-center overflow-visible after:absolute after:bottom-0 after:left-0 after:block after:h-[200px] after:w-full after:bg-[url('/icon/subtrans.png')] after:bg-cover after:bg-bottom after:bg-no-repeat after:content-['']"
      style={{
        backgroundImage: `
      url('/image/grid-pattern.png'),
      linear-gradient(180deg, #000A12, #671AA8, #0047F0)
    `,
      }}
    >
      <div className='custom-container mx-auto px-6 text-center'></div>
    </section>
  );
}
