'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
   <section
  className="
    relative overflow-hidden
    after:absolute after:top-0 after:left-0
    after:w-full after:h-[200px]
    after:bg-[url(/icon/subtract-trans.png)]
    after:bg-no-repeat after:bg-top after:bg-cover
    after:z-10
  "
  style={{
    backgroundImage: `
      url('/image/grid-pattern.png'),
      linear-gradient(180deg, #000A12, #671AA8, #0047F0)
    `,
  }}
>
  <div className="relative z-20">Content…</div>
</section>

    </section>
  );
}
