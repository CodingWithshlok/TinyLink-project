import React from 'react'
// import Link from 'next/cached-Link';
import Link from 'next/link';
const Navbar = () => {
  return (
   <nav className='h-16 bg-purple-700 flex justify-between items-center px-3 text-white'>
    <div className='logo font-bold text-lg'>
Bitlinks
    </div>
    <ul className='flex justify-center gap-4 items-center'>
        <Link href="/" ><li>Home</li></Link>
          <Link href="/about" ><li>About</li></Link>
          <Link href="/shorten" ><li>Shorten</li></Link>
          <Link href="/contact" ><li>Contact Us</li></Link>
        {/* <li>Home</li> */}
        <li className='flex gap-3'>
            <Link href="/shorten"><button className='bg-purple-500 py-2  font-bold rounded-lg shadow-lg p-3'>
                Try Now
            </button></Link>
             <Link href="/github"><button className='bg-purple-500  py-2 font-bold rounded-lg shadow-lg p-3'>Github</button> </Link>
        </li>

    </ul>
   </nav>
  )
}

export default Navbar
