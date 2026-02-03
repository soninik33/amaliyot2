import React from 'react'
import Logo from '../assets/Logo.png'

const Header = () => {
  return (
    <div>

<header className="flex gap-35 items-center px-10 py-8">
  <img className="w-37 cursor-pointer" src={Logo} alt="Logo"/>

  <ul className="flex gap-30 items-center text-lg text-gray-300">
    <li><a href="#" className="hover:text-white transition">Home</a></li>
    <li><a href="#" className="hover:text-white transition">Select</a></li>
    <li><a href="#" className="hover:text-white transition">Shop</a></li>
  </ul>
</header>

    </div>
  )
}

export default Header