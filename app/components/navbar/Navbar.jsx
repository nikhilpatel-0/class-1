import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='h-20 w-full bg-emerald-600 flex justify-between items-center px-6 text-2xl'>
        <h2 className='font-bold'>LOGO</h2>
        <div className='flex gap-4'>
           <Link href='/'>Home</Link>
           <Link href='/about'>About</Link>
           <Link href='/service'>Service</Link>
           <Link href='/contact'>Contact</Link>
           <Link href='/courses'>Courses</Link>
        </div>
    </div>
  )
}

export default Navbar