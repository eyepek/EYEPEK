import React from 'react';
import { FaGraduationCap, FaWhatsapp } from 'react-icons/fa';

export default function QuickActions() {
  return (
    <div className='fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6'>
      <a href='https://wa.me/917004374250?text=Hello%20EYEPEK%2C%20I%20need%20help.' target='_blank' rel='noreferrer' aria-label='Chat with EYEPEK on WhatsApp' className='flex h-14 w-14 items-center justify-center rounded-full bg-[#16a34a] text-2xl text-white shadow-xl shadow-green-950/25 ring-4 ring-white transition hover:-translate-y-1 hover:bg-green-700 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-green-500'>
        <FaWhatsapp aria-hidden='true' />
      </a>
      <a href='/course-finder' aria-label='Find your course with EYEPEK' className='inline-flex min-h-12 items-center gap-2 rounded-full border border-orange-300 bg-[#f5a623] px-5 py-3 text-sm font-extrabold text-[#102b4e] shadow-xl shadow-blue-950/15 transition hover:-translate-y-1 hover:bg-[#ffc15c] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-orange-500'>
        <FaGraduationCap aria-hidden='true' className='text-lg' />
        <span>Find Your Course</span>
      </a>
    </div>
  );
}
