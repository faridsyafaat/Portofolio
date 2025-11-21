'use client';

import Image from 'next/image';
import { FaInstagram, FaLinkedin, FaDribbble } from 'react-icons/fa';

export default function FooterSection() {
  return (
    <section className='bg-white py-16'>
      <div className='custom-container mx-auto justify-center px-6 text-center'>
        <div className='mb-6 flex h-36 w-36 items-center justify-center overflow-hidden rounded-full'>
          <Image
            src='/icon/footer.png'
            width={160}
            height={160}
            alt='Hero Foto'
            className='object-cover'
          />
        </div>
      </div>
    </section>
  );
}
