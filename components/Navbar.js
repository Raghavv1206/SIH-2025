import React from 'react'
import { useSession, signOut } from "next-auth/react"
import Link from 'next/link'
import Image from 'next/image'

// Icons from lucide-react
import { ShoppingBag, User, Heart } from 'lucide-react'

import logo from '../public/images/tribal trails wo text.png'
import logoline from '../public/images/tribal trails text3.png'

const Navbar = () => {
  const { data: session } = useSession()

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-black/40 hover:bg-black/90 backdrop-blur-sm border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center h-16 text-white">
        
        {/* Logo */}
        <Link href={"/"} className="flex items-center">
          <Image 
            src={logo} 
            alt="logo" 
            width={65} 
            height={65} 
            className="object-contain align-middle"
          />
          <Image 
            src={logoline} 
            alt="logo text" 
            width={140} 
            height={65} 
            className="object-contain align-middle"
          />
        </Link>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/destinations" className="hover:text-gray-300 transition">Destinations</Link>
          <Link href="/experiences" className="hover:text-gray-300 transition">Experiences</Link>
          <Link href="/shopping" className="hover:text-gray-300 transition">Home</Link>
        </div>

        {/* Right side icons & buttons */}
        <div className="flex items-center gap-5">
         

          {/* Profile icon */}
          {session && (
            <Link href="/profile" className="hover:text-gray-300 transition">
              <User size={22} />
            </Link>
          )}

          {/* Auth Buttons */}
          {session ? (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-white font-medium text-sm px-4 py-2 rounded-lg border border-transparent hover:border-gray-600 transition-all duration-200"
            >
              Logout
            </button>
          ) : (
            <Link href="/login">
              <button className="text-white font-medium text-sm px-4 py-2 rounded-lg border border-transparent hover:border-gray-600 transition-all duration-200">
                Login
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
