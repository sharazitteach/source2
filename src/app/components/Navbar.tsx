import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className="flex space-x-6 p-4 bg-gray-900 text-white">
      <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
    </div>
  )
}

export default Navbar
