'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
      className="relative overflow-hidden after:absolute after:top-0 after:left-0 after:z-10 after:h-[200px] after:w-full after:bg-[url('/icon/subtract-trans.png')] after:bg-top after:bg-no-repeat after:content-['']"
      style={{
        '--tw-after-background-size': '100% 200px',
      }}
    ></section>
  );
}
