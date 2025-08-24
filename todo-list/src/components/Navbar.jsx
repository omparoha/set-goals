import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex-justify-between bg-violet-800'>
        <ul className='flex text-white gap-7 p-5 font-bold'>
        <li className='cursor-pointer hover:font-bold transition-all'><a href="#">Home</a></li>
        <li className='cursor-pointer hover:font-bold transition-all'><a href="#">Goals</a></li>
        <li className='cursor-pointer hover:font-bold transition-all'><a href="#">Help</a></li>
        
        </ul>
        
    </nav>
  )
}

export default Navbar