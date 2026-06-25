'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bars3Icon,
  XMarkIcon,
  StarIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import Image from 'next/image';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isLoggedIn = false;
  const isPremium = false;
  const user = { name: "Rakib", photo: "" };

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-[#0A0A0A] border-b border-cyan-500/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4">
        <div className="flex items-center justify-between">
         
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <span className="text-white text-2xl font-bold">📘</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-white tracking-tighter">
                Life<span className="text-cyan-400">Vault</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link 
              href="/" 
              className={`relative transition-all duration-300 pb-1 ${
                isActive('/') 
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Home
              {isActive('/') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded"></span>
              )}
            </Link>

            <Link 
              href="/explore" 
              className={`relative transition-all duration-300 pb-1 ${
                isActive('/explore') 
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Explore
              {isActive('/explore') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded"></span>
              )}
            </Link>

            <Link 
              href="/dashboard/add-lesson" 
              className={`relative transition-all duration-300 pb-1 ${
                isActive('/dashboard/add-lesson') 
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Add Lesson
              {isActive('/dashboard/add-lesson') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded"></span>
              )}
            </Link>

            <Link 
              href="/dashboard/my-lessons" 
              className={`relative transition-all duration-300 pb-1 ${
                isActive('/dashboard/my-lessons') 
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              My Lessons
              {isActive('/dashboard/my-lessons') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded"></span>
              )}
            </Link>

            <Link 
              href="/public-lessons" 
              className={`relative transition-all duration-300 pb-1 ${
                isActive('/public-lessons') 
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Public Lessons
              {isActive('/public-lessons') && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded"></span>
              )}
            </Link>
          </div>

          {/* Right Side - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                {!isPremium && (
                  <Link
                    href="/pricing"
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-semibold rounded-2xl hover:scale-105 transition-all duration-200"
                  >
                    <StarIcon className="w-5 h-5" />
                    Upgrade
                  </Link>
                )}

                <div className="flex items-center gap-3 pl-4 border-l border-gray-700">
                  <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-cyan-400">
                    <Image
                      src={user.photo || "https://i.ibb.co.com/5Y7Y7Y7/default-avatar.png"}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-white text-sm font-medium">{user.name}</p>
                    {isPremium && <p className="text-amber-400 text-xs">Premium ⭐</p>}
                  </div>
                </div>

                <button className="text-gray-400 hover:text-red-400 transition p-2">
                  <ArrowRightOnRectangleIcon className="w-6 h-6" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-6 py-2.5 text-gray-300 border border-gray-600 rounded-2xl hover:border-gray-400 hover:text-white transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold rounded-2xl hover:scale-105 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white p-2"
          >
            {isOpen ? <XMarkIcon className="w-7 h-7" /> : <Bars3Icon className="w-7 h-7" />}
          </button>
        </div>

        {/* ==================== MOBILE MENU ==================== */}
        {isOpen && (
          <div className="md:hidden mt-4 py-5 border-t border-gray-800">
            <div className="flex flex-col gap-6 text-base">
              <Link 
                href="/" 
                className={`relative pb-1 inline-block ${
                  isActive('/') 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Home
               
              </Link>

              <Link 
                href="/explore" 
                className={`relative pb-1 inline-block ${
                  isActive('/explore') 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Explore
                
              </Link>

              <Link 
                href="/dashboard/add-lesson" 
                className={`relative pb-1 inline-block ${
                  isActive('/dashboard/add-lesson') 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Add Lesson
                
              </Link>

              <Link 
                href="/dashboard/my-lessons" 
                className={`relative pb-1 inline-block ${
                  isActive('/dashboard/my-lessons') 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                My Lessons
                
              </Link>

              <Link 
                href="/public-lessons" 
                className={`relative pb-1 inline-block ${
                  isActive('/public-lessons') 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Public Lessons
                
              </Link>

              {isLoggedIn && !isPremium && (
                <Link 
                  href="/pricing" 
                  className="text-amber-400 font-medium flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <StarIcon className="w-5 h-5" /> Upgrade to Premium
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;