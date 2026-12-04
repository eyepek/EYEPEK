import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function QuickActions() {
  return (
    <div className='fixed bottom-4 right-4 z-[60] sm:bottom-6 sm:right-6'>
      <a href='https://wa.me/917004374250?text=Hello%20EYEPEK%2C%20I%20need%20course%20and%20admission%20guidance.' target='_blank' rel='noreferrer' aria-label='Chat with EYEPEK on WhatsApp' className='flex h-12 w-12 items-center justify-center rounded-full bg-[#16a34a] text-2xl text-white shadow-xl shadow-green-950/25 ring-4 ring-white transition hover:-translate-y-1 hover:bg-green-700 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-green-500'>
        <FaWhatsapp aria-hidden='true' />
      </a>
    </div>
  );
}
