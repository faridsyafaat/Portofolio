'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className="relative -mt-[800px] overflow-visible after:absolute after:top-0 after:left-0 after:z-20 after:h-[800px] after:w-full after:bg-[url('/icon/subtrans.png')] after:bg-contain after:bg-top after:bg-no-repeat after:content-['']">
      <div className='relative z-30'>Footer content here</div>
    </section>
  );
}
