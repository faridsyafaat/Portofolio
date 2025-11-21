'use client';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { navigationData } from '@/constants/navigation-data';
import { Menu } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 100],
    ['rgba(12,13,13,0', 'rgba(12,13,13,0.5)']
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(10px)']
  );

  return (
    <motion.header
      style={{ background, backdropFilter: backdropBlur }}
      className='fixed top-0 z-50 w-full'
    >
      <div className='custom-container flex-between h-12 bg-blue-700 md:h-18'>
        {/* image */}
        <Image
          src='/images/logo.png'
          alt='logo'
          width={141}
          height={32}
          className='max-md:h-9 max-md:w-35.25'
        />
        {/* nav */}
        <nav className='hidden lg:block'>
          <ul className='flex-start gap-spading-md text-white'>
            {navigationData.map((data) => (
              <li key={data.label}>
                <Link href={data.href} className='hover:text-primary-200 p-4'>
                  {data.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* button */}
        <Button asChild className='item-center hidden lg:flex'>
          <Link href='#contact'>
            <Mail size={14} className='mr-2 translate-y-px' />
            Hire Me
          </Link>
        </Button>

        {/* hamburger menu */}

        <Sheet>
          <SheetTrigger asChild>
            <button className='lg:hidden'>
              <Menu className='h-7 w-7 cursor-pointer text-white' />
            </button>
          </SheetTrigger>

          <SheetContent className='w-full bg-white p-6 text-black'>
            <nav className='md-2'>
              {/* Logo Mobile (Hitam) */}
              <div className='mb-6 flex'>
                <Image
                  src='image/logo-black.png'
                  alt='logo-black'
                  width={120}
                  height={28}
                />
              </div>

              {/* Menu Mobile */}
              <ul className='flex flex-col gap-4'>
                {navigationData.map((data) => (
                  <li key={data.label}>
                    <Link
                      href={data.href}
                      className='hover:text-primary-200 p-4'
                    >
                      {data.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Button Mobile */}
              <Button asChild className='mt-4 flex w-full justify-center'>
                <Link href='#contact' className='item-center flex gap-2'>
                  <Mail className='mr-3' />
                  Hire Me
                </Link>
              </Button>
            </nav>

            {/* Button Mobile */}
            <Button asChild className='lg-flex hidden'>
              <Link href='#contact'>
                <Mail className='mr-3' />
                Hire Me
              </Link>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
};
export default Navbar;
