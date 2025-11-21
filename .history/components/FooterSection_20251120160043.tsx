'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section
  className="relative pt-[180px] pb-[120px] text-white overflow-hidden"
  style={{
    backgroundImage: `
      url('/image/grid-pattern.png'),
      linear-gradient(180deg, #000A12, #671AA8, #0047F0)
    `,
    backgroundSize: 'cover, cover',
  }}
>
  <img
    src="/icon/subtract.png"
    className="absolute top-0 left-0 w-full pointer-events-none select-none"
  />

  <div className="custom-container mx-auto px-6 text-center">
    {/* footer content */}
  </div></div>
    </section>
  );
}
