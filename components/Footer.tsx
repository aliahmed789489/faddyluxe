'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-black text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link href="/" className="flex flex-col">
            <span className="text-3xl font-serif font-bold tracking-tighter text-luxury-pink">
              FADDY LUXE
            </span>
            <span className="text-xs uppercase tracking-[0.4em] font-sans -mt-1 text-glitter-silver">
              Events
            </span>
          </Link>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Crafting luxury experiences and unforgettable moments. From dream weddings to grand corporate events, we bring your vision to life with elegance and style.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-luxury-pink hover:border-luxury-pink transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-luxury-pink hover:border-luxury-pink transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-luxury-pink hover:border-luxury-pink transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-serif font-bold mb-6 text-luxury-pink">Quick Links</h4>
          <ul className="space-y-4 text-neutral-400 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Our Services</Link></li>
            <li><Link href="/gallery" className="hover:text-white transition-colors">Event Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-serif font-bold mb-6 text-luxury-pink">Our Services</h4>
          <ul className="space-y-4 text-neutral-400 text-sm">
            <li>Weddings</li>
            <li>Birthday Parties</li>
            <li>Bridal Showers</li>
            <li>Corporate Events</li>
            <li>Themed Parties</li>
            <li>Luxury Décor</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-serif font-bold mb-6 text-luxury-pink">Get In Touch</h4>
          <ul className="space-y-4 text-neutral-400 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-luxury-pink shrink-0" />
              <span>123 Luxury Lane, Elite District, NY 10001</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-luxury-pink shrink-0" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-luxury-pink shrink-0" />
              <span>hello@faddyluxe.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center text-neutral-500 text-xs uppercase tracking-widest">
        <p>© {new Date().getFullYear()} Faddy Luxe Events. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
