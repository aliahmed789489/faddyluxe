'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const servicesDetail = [
  {
    id: 'birthdays',
    title: 'Birthday Events',
    subtitle: 'Milestones Worth Celebrating',
    description: 'Whether it’s a whimsical first birthday or a sophisticated milestone celebration, we bring creativity and joy to every birthday event. Our team handles everything from theme development to the final setup.',
    included: ['Custom Theme Design', 'Balloon Art & Backdrops', 'Cake & Dessert Table Styling', 'Entertainment Coordination', 'Professional Photography'],
    image: 'https://picsum.photos/seed/bday-detail/800/1000',
  },
  {
    id: 'bridal-showers',
    title: 'Bridal Showers',
    subtitle: 'Elegant Pre-Wedding Bliss',
    description: 'Celebrate the bride-to-be with an elegant and personalized bridal shower. We specialize in creating sophisticated atmospheres that reflect the bride’s personality and style.',
    included: ['Floral Design', 'Bespoke Stationery', 'Catering Management', 'Interactive Game Setup', 'Luxury Gift Tables'],
    image: 'https://picsum.photos/seed/bridal-detail/800/1000',
  },
  {
    id: 'weddings',
    title: 'Weddings',
    subtitle: 'Your Dream Day, Perfected',
    description: 'From intimate ceremonies to grand receptions, we provide full-service wedding planning and décor. We focus on creating a cohesive aesthetic that tells your unique love story.',
    included: ['Full Wedding Planning', 'Stage & Aisle Décor', 'Floral Installations', 'Vendor Management', 'On-the-day Coordination'],
    image: 'https://picsum.photos/seed/wedding-detail/800/1000',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    subtitle: 'Professional Excellence',
    description: 'Elevate your brand with professionally managed corporate events. We handle product launches, galas, and conferences with precision and a touch of luxury.',
    included: ['Brand-Aligned Décor', 'Audio-Visual Setup', 'Gala Dinner Planning', 'Guest Management', 'Corporate Gifting'],
    image: 'https://picsum.photos/seed/corp-detail/800/1000',
  },
  {
    id: 'themed',
    title: 'Themed Parties',
    subtitle: 'Immersive Experiences',
    description: 'Transport your guests to another world with our immersive themed party designs. From Great Gatsby to Tropical Paradise, we handle every detail of the theme.',
    included: ['Concept Development', 'Immersive Props', 'Themed Lighting', 'Costume Coordination', 'Special Effects'],
    image: 'https://picsum.photos/seed/theme-detail/800/1000',
  },
  {
    id: 'decor',
    title: 'Custom Luxury Décor',
    subtitle: 'Artistic Installations',
    description: 'Our custom décor services are for those who want something truly unique. We create one-of-a-kind floral and structural installations that serve as the centerpiece of your event.',
    included: ['Floral Sculptures', 'Custom Stage Design', 'Luxury Table Scapes', 'Ceiling Installations', 'Lighting Design'],
    image: 'https://picsum.photos/seed/decor-detail/800/1000',
  },
];

export default function Services() {
  return (
    <main>
      <Navbar />
      <WhatsAppButton />

      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center bg-luxury-black">
        <Image 
          src="https://picsum.photos/seed/services-hero/1920/1080" 
          alt="Our Services" 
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
            Bespoke Experiences
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white"
          >
            Our Services
          </motion.h1>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-32">
          {servicesDetail.map((service, idx) => (
            <div 
              key={service.id} 
              id={service.id}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center scroll-mt-32`}
            >
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="w-full md:w-1/2 relative h-[600px] rounded-[3rem] overflow-hidden shadow-2xl"
              >
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/40 to-transparent" />
              </motion.div>
              
              <div className="w-full md:w-1/2 space-y-8">
                <div className="space-y-4">
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-luxury-pink font-script text-3xl block"
                  >
                    {service.subtitle}
                  </motion.span>
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-5xl font-serif font-bold text-luxury-black"
                  >
                    {service.title}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-neutral-600 leading-relaxed"
                  >
                    {service.description}
                  </motion.p>
                </div>

                <div className="space-y-4">
                  <motion.h3 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-xl font-serif font-bold text-luxury-black"
                  >
                    What&apos;s Included:
                  </motion.h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.included.map((item, i) => (
                      <motion.li 
                        key={item} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + (i * 0.05) }}
                        className="flex items-center space-x-3 text-neutral-600"
                      >
                        <CheckCircle2 size={18} className="text-luxury-pink shrink-0" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center space-x-3 bg-luxury-pink text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-luxury-black transition-all shadow-xl group"
                  >
                    <span>Inquire Now</span>
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Request CTA */}
      <section className="py-24 px-6 bg-luxury-black text-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <SectionHeading 
            title="Need Something Unique?" 
            subtitle="Custom Requests" 
            light
          />
          <p className="text-xl text-neutral-300">
            Don&apos;t see exactly what you&apos;re looking for? We specialize in bespoke luxury event management. Contact us to discuss your unique vision.
          </p>
          <Link 
            href="/contact" 
            className="inline-block px-12 py-5 border-2 border-luxury-pink text-luxury-pink rounded-full font-bold uppercase tracking-widest hover:bg-luxury-pink hover:text-white transition-all shadow-xl"
          >
            Discuss Your Vision
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
