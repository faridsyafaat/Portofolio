'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className="relative after:absolute after:top-0 after:left-0 after:h-[250px] after:w-full after:bg-[url(/icon/subtract-trans.png)] after:bg-cover after:bg-top after:bg-no-repeat after:content-['']">
      <div className='custom-container mx-auto px-6 text-center'>
        {/* Footer content */}
      </div>
    </section>
  );
}
