"use client"
import React, { useState } from 'react'
import { useSession, signOut } from "next-auth/react"
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from "framer-motion"

// Icons
import { ShoppingBag, User, Heart, X, Compass, Bot } from 'lucide-react'

import logo from '../public/images/tribal trails wo text.png'
import logoline from '../public/images/tribal trails text3.png'

const Tnavbar = () => {
  const { data: session } = useSession()
  const [profileOpen, setProfileOpen] = useState(false)
  const [selectedProfileSection, setSelectedProfileSection] = useState(null)

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-black/40 hover:bg-black/90 backdrop-blur-sm border-b border-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center h-16 text-white">
          {/* Logo */}
          <Link href={"/"} className="flex items-center">
            <Image src={logo} alt="logo" width={65} height={65} className="object-contain align-middle" />
            <Image src={logoline} alt="logo text" width={140} height={65} className="object-contain align-middle" />
          </Link>

          {/* Center Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/destinations" className="hover:text-gray-300 transition">Destinations</Link>
            <Link href="/experiences" className="hover:text-gray-300 transition">Experiences</Link>
            <Link href="/shopping" className="hover:text-gray-300 transition">Shopping</Link>
          </div>

          {/* Right side icons & buttons */}
          <div className="flex items-center gap-5">
            <Link href="/cart" className="hover:text-gray-300 transition"><ShoppingBag size={22} /></Link>
            <Link href="/wishlist" className="hover:text-gray-300 transition"><Heart size={22} /></Link>

            {/* Profile Icon */}
            {session && (
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="hover:text-gray-300 transition relative"
              >
                <User size={22} />
              </button>
            )}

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

      {/* Floating Profile Page */}
      <AnimatePresence>
        {profileOpen && (
          <>
            {/* Background Overlay */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 0.6 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-40 bg-black"
              onClick={() => setProfileOpen(false)}
            />

            {/* Profile Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, x: 100, y: -50 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, x: 100, y: -50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed top-16 right-6 z-50 w-96 md:w-[28rem] h-[80vh] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl text-white p-6 flex flex-col"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">My Profile</h2>
                <button onClick={() => setProfileOpen(false)} className="hover:text-gray-400">
                  <X size={20} />
                </button>
              </div>

              {/* Menu / Sections */}
              {!selectedProfileSection ? (
                <div className="space-y-3 flex-1 overflow-y-auto">
                  <button
                    className="w-full justify-start h-auto bg-white/5 hover:bg-white/10 p-4 text-left flex items-center gap-3 rounded-lg transition"
                    onClick={() => setSelectedProfileSection("personal")}
                  >
                    <User size={20} />
                    <div>
                      <div className="font-semibold">Personal Info</div>
                      <div className="text-sm text-gray-400">View and edit your info</div>
                    </div>
                  </button>

                  <button
                    className="w-full justify-start h-auto bg-white/5 hover:bg-white/10 p-4 text-left flex items-center gap-3 rounded-lg transition"
                    onClick={() => setSelectedProfileSection("account")}
                  >
                    <Compass size={20} />
                    <div>
                      <div className="font-semibold">Account Settings</div>
                      <div className="text-sm text-gray-400">Manage your account</div>
                    </div>
                  </button>

                  <button
                    className="w-full justify-start h-auto bg-white/5 hover:bg-white/10 p-4 text-left flex items-center gap-3 rounded-lg transition"
                    onClick={() => setSelectedProfileSection("help")}
                  >
                    <Bot size={20} />
                    <div>
                      <div className="font-semibold">Help & Guide</div>
                      <div className="text-sm text-gray-400">Tips for using the website</div>
                    </div>
                  </button>
                </div>
              ) : (
                <div className="space-y-4 flex-1 flex flex-col">
                  <button
                    className="w-full justify-start bg-white/5 hover:bg-white/10 rounded-lg p-3 transition"
                    onClick={() => setSelectedProfileSection(null)}
                  >
                    ← Back to menu
                  </button>

                  <div className="flex-1 overflow-y-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4">
                    {selectedProfileSection === "personal" && (
                      <div className="space-y-3 text-white">
                        <h4 className="font-semibold text-lg">Personal Info</h4>
                        <p className="text-sm">Name: {session.user.name}</p>
                        <p className="text-sm">Email: {session.user.email}</p>
                        <p className="text-sm">Role: {session.user.type || "Tourist"}</p>
                        <p className="text-sm">Joined: Just now (demo)</p>
                      </div>
                    )}

                    {selectedProfileSection === "account" && (
                      <div className="space-y-3 text-white">
                        <h4 className="font-semibold text-lg">Account Settings</h4>
                        <p className="text-sm">Change password</p>
                        <p className="text-sm">Manage connected accounts</p>
                        <p className="text-sm">Privacy settings</p>
                      </div>
                    )}

                    {selectedProfileSection === "help" && (
                      <div className="space-y-3 text-white">
                        <h4 className="font-semibold text-lg">Help & Guide</h4>
                        <p className="text-sm">• Upload monument photos in Guide section</p>
                        <p className="text-sm">• Check festival calendar for events</p>
                        <p className="text-sm">• Explore street views before visiting</p>
                        <p className="text-sm">• Browse local artisan products</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 mt-4">
                    <button className="w-full bg-amber-500 hover:bg-amber-600 py-2 rounded-lg font-medium">
                      Edit Profile
                    </button>
                    <button
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg font-medium"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Tnavbar
