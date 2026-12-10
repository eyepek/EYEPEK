import React from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export default function QuickActions() {
  return (
    <nav aria-label='Quick contact with EYEPEK' className='fixed bottom-4 right-4 z-[60] flex items-center gap-2 sm:bottom-6 sm:right-6'>
      <a href='tel:+917004374250' aria-label='Call EYEPEK on +91 70043 74250' className='inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#173f70] text-xl text-white shadow-xl shadow-blue-950/25 ring-4 ring-white transition hover:-translate-y-1 hover:bg-[#102b4e] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:h-13 sm:w-auto sm:gap-2 sm:px-4 sm:text-base'>
        <FaPhoneAlt aria-hidden='true' />
        <span className='hidden font-bold sm:inline'>Call</span>
      </a>
      <a href='https://wa.me/917004374250?text=Hello%20EYEPEK%2C%20I%20would%20like%20to%20make%20an%20enquiry.' target='_blank' rel='noreferrer' aria-label='Chat with EYEPEK on WhatsApp' className='inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#16a34a] text-2xl text-white shadow-xl shadow-green-950/25 ring-4 ring-white transition hover:-translate-y-1 hover:bg-green-700 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-green-500 sm:h-13 sm:w-auto sm:gap-2 sm:px-4 sm:text-base'>
        <FaWhatsapp aria-hidden='true' />
        <span className='hidden font-bold sm:inline'>WhatsApp</span>
      </a>
    </nav>
  );
}
