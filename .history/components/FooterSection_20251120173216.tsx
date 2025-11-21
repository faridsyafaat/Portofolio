'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
      className='after:content relative overflow-hidden after:absolute after:top-0 after:left-0 after:z-10 after:h-[250px] after:w-full after:bg-red-500 after:bg-[url(/icon/subtract-trans.png)] after:bg-cover after:bg-top after:bg-no-repeat'
      style={{
        backgroundImage: `
      url('/image/grid-pattern.png'),
      linear-gradient(180deg, #000A12, #671AA8, #0047F0)
    `,
      }}
    >
      <div className='relative z-20'>tes</div>
    </section>
  );
}
