'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className="relative z-30 -mt-[2px] overflow-visible after:absolute after:top-[-150px] after:left-0 after:z-30 after:z-50 after:h-[710px] after:w-full after:bg-[url('/icon/subtrans.png')] after:bg-contain after:bg-top after:bg-no-repeat after:content-['']">
      <div className='relative z-10'></div>
    </section>
  );
}
