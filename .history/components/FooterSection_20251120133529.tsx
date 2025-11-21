'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <div className='relative h-64 w-full'>
          <Image
            src='/icon/footer.png'
            alt='Footer Background'
            fill
            className='object-cover'
          />
        </div>
      </div>
    </section>
  );
}
