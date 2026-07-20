import React from 'react'
import Logo from '../assets/SiteLogo.png'

const NavBar = () => {
  return (
    <>
    <header className="text-gray-600 body-font">
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
     
      <span className="ml-3 text-xl"><img src={Logo} alt="logo"/></span>
    </a>
    <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
      <a className="mr-5 hover:text-gray-900">About</a>
      <a className="mr-5 hover:text-gray-900">pricing</a>
      <a className="mr-5 hover:text-gray-900">Team</a>
      <a className="mr-5 hover:text-gray-900">Gallery</a>
        <a className="mr-5 hover:text-gray-900">Features</a>
    </nav>
    <button className="inline-flex items-center border-1 py-1 px-7 focus:outline-none rounded text-base mt-4 md:mt-0 border-gradient">contact us
    </button>
  </div>
</header>
    </>
  )
}

export default NavBar
