'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className="relative after:absolute after:top-[-150px] after:left-0 after:z-10 after:h-[800px] after:w-full after:bg-[url('/icon/subtrans.png')] after:bg-contain after:bg-top after:bg-no-repeat">
      <div className='relative z-10'></div>
    </section>
  );
}
