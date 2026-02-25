'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = ['All', 'Wedding', 'Birthday', 'Bridal', 'Corporate'];

const galleryItems = [
  { id: 1, category: 'Wedding', title: 'Royal Garden Wedding', image: 'https://picsum.photos/seed/gal1/800/1000' },
  { id: 2, category: 'Birthday', title: 'Sweet 16 Celebration', image: 'https://picsum.photos/seed/gal2/800/600' },
  { id: 3, category: 'Bridal', title: 'Floral Bridal Shower', image: 'https://picsum.photos/seed/gal3/800/800' },
  { id: 4, category: 'Corporate', title: 'Tech Gala 2024', image: 'https://picsum.photos/seed/gal4/800/1200' },
  { id: 5, category: 'Wedding', title: 'Beachside Vows', image: 'https://picsum.photos/seed/gal5/800/800' },
  { id: 6, category: 'Birthday', title: 'Golden Jubilee', image: 'https://picsum.photos/seed/gal6/800/1000' },
  { id: 7, category: 'Bridal', title: 'Modern Minimalist Shower', image: 'https://picsum.photos/seed/gal7/800/600' },
  { id: 8, category: 'Corporate', title: 'Product Launch Event', image: 'https://picsum.photos/seed/gal8/800/800' },
  { id: 9, category: 'Wedding', title: 'Classic Ballroom Wedding', image: 'https://picsum.photos/seed/gal9/800/1200' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <main>
      <Navbar />
      <WhatsAppButton />

      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center bg-luxury-black">
        <Image 
          src="https://picsum.photos/seed/gallery-hero/1920/1080" 
          alt="Our Gallery" 
          fill 
          className="object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-luxury-pink font-script text-4xl block mb-4"
          >
            Visual Excellence
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white"
          >
            Event Gallery
          </motion.h1>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  'px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all border-2',
                  filter === cat 
                    ? 'bg-luxury-pink border-luxury-pink text-white shadow-lg' 
                    : 'border-neutral-200 text-neutral-500 hover:border-luxury-pink hover:text-luxury-pink'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry-like Grid */}
          <motion.div 
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="relative group cursor-pointer break-inside-avoid rounded-3xl overflow-hidden shadow-lg"
                  onClick={() => setSelectedImage(item)}
                >
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    width={800}
                    height={1000}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                    <ZoomIn className="text-luxury-pink mb-4" size={32} />
                    <span className="text-luxury-pink font-script text-2xl mb-1">{item.category}</span>
                    <h3 className="text-white text-xl font-serif font-bold">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-luxury-black/95 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-luxury-pink transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[80vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[70vh] rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  src={selectedImage.image} 
                  alt={selectedImage.title} 
                  fill 
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-8 text-center">
                <span className="text-luxury-pink font-script text-3xl block mb-2">{selectedImage.category}</span>
                <h2 className="text-white text-3xl font-serif font-bold">{selectedImage.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
