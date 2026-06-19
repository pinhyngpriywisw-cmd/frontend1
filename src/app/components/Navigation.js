'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import LoginModal from '@/app/components/LoginModal'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Service', href: '/service' },
    { name: 'Contact', href: '/contact' },
    { name: 'Sign In', href: '/login' },
    { name: 'Sign Up', href: '/register' }
  ]

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md shadow-sm">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-16 items-center justify-between">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <Image
                src="/logo.svg"
                alt="THE FOOL logo"
                width={40}
                height={40}
                className="rounded-xl"
              />

              <div>
                <h1 className="text-lg font-bold text-white tracking-wide">
                  THE FOOL
                </h1>
                <p className="text-xs text-amber-500 tracking-wider">
                  Premium RC Aircraft
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative text-zinc-300 transition-all duration-300 hover:text-amber-400 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-amber-400 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop Login Button */}
            <div className="hidden md:block">
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 hover:shadow-lg hover:shadow-amber-500/30"
              >
                เข้าสู่ระบบ
              </button>
            </div>

            {/* Mobile Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden rounded-lg p-2 text-zinc-300 transition hover:bg-zinc-800"
            >
              <div className="space-y-1.5">
                <span
                  className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    isOpen ? 'translate-y-2 rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    isOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    isOpen ? '-translate-y-2 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
              isOpen ? 'max-h-96 opacity-100 py-4' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="flex flex-col gap-2">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-4 py-3 text-zinc-300 transition-all duration-200 hover:bg-zinc-800 hover:text-amber-400"
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Login Button */}
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsLoginModalOpen(true)
                }}
                className="mt-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-3 text-center text-zinc-950 font-medium transition-colors"
              >
                เข้าสู่ระบบ
              </button>
            </div>
          </div>
        </div>
      </nav>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  )
}