'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-white/80 backdrop-blur-lg shadow-md py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex flex-col items-center">
          <span className="text-2xl font-serif font-bold tracking-tighter text-luxury-pink">
            FADDY LUXE
          </span>
          <span className={cn(
            "text-[10px] uppercase tracking-[0.3em] font-sans -mt-1 transition-colors duration-300",
            scrolled ? "text-luxury-black" : "text-white"
          )}>
            Events
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                'text-sm font-medium uppercase tracking-widest hover:text-luxury-pink transition-colors relative group',
                pathname === link.href 
                  ? 'text-luxury-pink' 
                  : (scrolled ? 'text-luxury-black' : 'text-white')
              )}
            >
              {link.name}
              <span className={cn(
                'absolute -bottom-1 left-0 w-0 h-0.5 bg-luxury-pink transition-all duration-300 group-hover:w-full',
                pathname === link.href ? 'w-full' : 'w-0'
              )} />
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-luxury-pink text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-luxury-pink/90 transition-all transform hover:scale-105 shadow-lg"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2 transition-colors duration-300",
            scrolled ? "text-luxury-black" : "text-white"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl md:hidden flex flex-col items-center py-10 space-y-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'text-lg font-serif font-semibold hover:text-luxury-pink transition-colors',
                  pathname === link.href ? 'text-luxury-pink' : 'text-luxury-black'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-luxury-pink text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest"
            >
              Book Now
            </Link>
            <div className="flex space-x-6 pt-4">
              <Instagram className="text-luxury-pink cursor-pointer" size={20} />
              <Facebook className="text-luxury-pink cursor-pointer" size={20} />
              <Mail className="text-luxury-pink cursor-pointer" size={20} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
