'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Cake, 
  Heart, 
  Briefcase, 
  Sparkles, 
  PartyPopper, 
  Gem,
  CheckCircle2,
  Star,
  Quote,
  Instagram,
  ArrowRight
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import RevealText from '@/components/RevealText';
import { cn } from '@/lib/utils';

const services = [
  {
    title: 'Birthday Events',
    icon: Cake,
    description: 'From first birthdays to grand milestones, we create magical celebrations.',
    href: '/services#birthdays'
  },
  {
    title: 'Bridal Showers',
    icon: Heart,
    description: 'Elegant and sophisticated pre-wedding celebrations for the bride-to-be.',
    href: '/services#bridal-showers'
  },
  {
    title: 'Weddings',
    icon: Gem,
    description: 'Bespoke wedding planning and décor for your most special day.',
    href: '/services#weddings'
  },
  {
    title: 'Corporate Events',
    icon: Briefcase,
    description: 'Professional and impactful events that reflect your brand excellence.',
    href: '/services#corporate'
  },
  {
    title: 'Themed Parties',
    icon: PartyPopper,
    description: 'Immersive themed experiences tailored to your unique vision.',
    href: '/services#themed'
  },
  {
    title: 'Luxury Décor',
    icon: Sparkles,
    description: 'Custom high-end floral and stage setups for any occasion.',
    href: '/services#decor'
  },
];

const whyChooseUs = [
  { title: 'Premium Décor', icon: Gem },
  { title: 'Creative Themes', icon: Sparkles },
  { title: 'On-Time Execution', icon: CheckCircle2 },
  { title: 'Attention to Detail', icon: Heart },
  { title: 'Affordable Luxury', icon: Star },
];

const stats = [
  { label: 'Events Completed', value: '100+' },
  { label: 'Happy Clients', value: '50+' },
  { label: 'Years Experience', value: '5+' },
  { label: 'Awards Won', value: '12' },
];

const featuredEvents = [
  { name: 'Enchanted Garden Wedding', type: 'Wedding', image: 'https://picsum.photos/seed/wedding1/800/600' },
  { name: 'Neon Nights 21st', type: 'Birthday', image: 'https://picsum.photos/seed/bday1/800/600' },
  { name: 'Corporate Gala 2024', type: 'Corporate', image: 'https://picsum.photos/seed/corp1/800/600' },
  { name: 'Boho Chic Bridal Shower', type: 'Bridal Shower', image: 'https://picsum.photos/seed/bridal1/800/600' },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    rating: 5,
    text: 'Faddy Luxe transformed our wedding into a literal fairytale. Every detail was perfect beyond words!',
  },
  {
    name: 'Michael Chen',
    rating: 5,
    text: 'The most professional event team I have ever worked with. Our corporate gala was a massive success.',
  },
  {
    name: 'Amina Bello',
    rating: 5,
    text: 'They took my vague ideas and turned them into a stunning reality for my 30th birthday. Highly recommend!',
  },
];

const packages = [
  {
    name: 'Silver Package',
    price: 'Starting from $1,500',
    features: ['Basic Décor', 'Event Coordination', 'Standard Lighting', 'Floral Arrangements'],
    highlight: false,
  },
  {
    name: 'Gold Package',
    price: 'Starting from $3,500',
    features: ['Premium Décor', 'Full Planning', 'Custom Lighting', 'Premium Florals', 'Photography'],
    highlight: true,
  },
  {
    name: 'Luxe Package',
    price: 'Custom Pricing',
    features: ['Ultra-Luxury Décor', 'VIP Concierge', 'Cinematography', 'International Florals', 'Celebrity Styling'],
    highlight: false,
  },
];

const processSteps = [
  { title: 'Consultation', description: 'We meet to discuss your vision, budget, and requirements.' },
  { title: 'Planning', description: 'Detailed moodboards, vendor selection, and timeline creation.' },
  { title: 'Design & Setup', description: 'Our team brings the vision to life with meticulous setup.' },
  { title: 'Celebration', description: 'Enjoy your flawless event while we handle everything.' },
];

export default function Home() {
  const [sparkles] = useState(() => [...Array(20)].map(() => ({
    x: Math.random() * 100 + '%',
    y: Math.random() * 100 + '%',
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5,
  })));

  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <WhatsAppButton />

      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-luxury-pink/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glitter-silver/10 rounded-full blur-[150px] animate-pulse delay-1000" />
          <Image 
            src="https://picsum.photos/seed/luxury-bg/1920/1080" 
            alt="Luxury Event" 
            fill 
            className="object-cover opacity-40"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-transparent to-luxury-black" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-luxury-pink font-script text-4xl md:text-6xl mb-4 block"
          >
            Crafting Unforgettable Moments
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 tracking-tighter"
          >
            Luxury Event Styling <br /> & <span className="text-luxury-pink">Décor</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link 
              href="/contact" 
              className="px-10 py-4 bg-luxury-pink text-white rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-luxury-pink transition-all transform hover:scale-105 shadow-2xl glitter-hover"
            >
              Book Your Event
            </Link>
            <Link 
              href="/gallery" 
              className="px-10 py-4 border-2 border-white text-white rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-luxury-black transition-all transform hover:scale-105"
            >
              View Our Work
            </Link>
          </motion.div>
        </div>

        {/* Floating Sparkles (SVG) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {sparkles.map((sparkle, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              initial={{ 
                x: sparkle.x, 
                y: sparkle.y,
                opacity: 0 
              }}
              animate={{ 
                y: [null, '-20%'],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: sparkle.duration, 
                repeat: Infinity,
                delay: sparkle.delay
              }}
            />
          ))}
        </div>
      </section>

      {/* 2. About Preview */}
      <section className="py-24 px-6 bg-luxury-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image 
              src="https://picsum.photos/seed/about-preview/800/1000" 
              alt="Faddy Luxe Events Team" 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border-[15px] border-white/20 m-6 rounded-xl pointer-events-none" />
          </motion.div>
          <div className="space-y-8">
            <SectionHeading 
              title="Excellence in Every Detail" 
              subtitle="The Faddy Luxe Story" 
              centered={false}
            />
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-lg text-neutral-600 leading-relaxed"
            >
              Faddy Luxe Events is more than just an event management company; we are creators of luxury experiences. Founded on the principles of elegance, innovation, and impeccable service, we specialize in turning your dreams into breathtaking realities.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-neutral-600 leading-relaxed"
            >
              Whether it&apos;s an intimate bridal shower or a grand corporate gala, our team brings a unique blend of creativity and precision to every project.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Link 
                href="/about" 
                className="inline-flex items-center space-x-2 text-luxury-pink font-bold uppercase tracking-widest group"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-24 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Our Luxury Services" 
            subtitle="What We Do Best" 
            description="We offer a wide range of event management services tailored to meet the highest standards of luxury and style."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-neutral-100 group"
              >
                <div className="w-16 h-16 bg-luxury-pink/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-luxury-pink group-hover:text-white transition-colors">
                  <service.icon size={32} className="text-luxury-pink group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-luxury-black">{service.title}</h3>
                <p className="text-neutral-500 mb-8 leading-relaxed">{service.description}</p>
                <Link 
                  href={service.href}
                  className="text-sm font-bold uppercase tracking-widest text-luxury-pink hover:text-luxury-black transition-colors flex items-center space-x-2"
                >
                  <span>Explore</span>
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-24 px-6 bg-luxury-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-luxury-pink/5 skew-x-12 transform translate-x-1/4" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <SectionHeading 
                title="Why Choose Faddy Luxe?" 
                subtitle="The Luxury Advantage" 
                centered={false}
                light
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
                {whyChooseUs.map((item, idx) => (
                  <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center space-x-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-luxury-pink flex items-center justify-center shrink-0">
                      <item.icon size={20} />
                    </div>
                    <span className="font-bold uppercase tracking-widest text-sm">{item.title}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-3xl text-center"
                >
                  <div className="text-5xl font-serif font-bold text-luxury-pink mb-2">{stat.value}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-neutral-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Events */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Featured Events" 
            subtitle="Our Masterpieces" 
            description="Take a look at some of our most prestigious and beautifully styled events."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredEvents.map((event, idx) => (
              <motion.div
                key={event.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[400px] rounded-3xl overflow-hidden shadow-xl"
              >
                <Image 
                  src={event.image} 
                  alt={event.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex flex-col justify-end p-10">
                  <span className="text-luxury-pink font-script text-2xl mb-2">{event.type}</span>
                  <h3 className="text-white text-3xl font-serif font-bold">{event.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link 
              href="/gallery" 
              className="px-10 py-4 border-2 border-luxury-pink text-luxury-pink rounded-full font-bold uppercase tracking-widest hover:bg-luxury-pink hover:text-white transition-all"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-24 px-6 bg-neutral-50 relative overflow-hidden">
        <Quote className="absolute top-20 left-20 text-luxury-pink/5 w-64 h-64 -rotate-12" />
        <div className="max-w-5xl mx-auto relative z-10">
          <SectionHeading 
            title="Client Love" 
            subtitle="Kind Words" 
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-neutral-100"
              >
                <div className="flex text-luxury-pink mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-neutral-600 italic mb-8 leading-relaxed">&quot;{t.text}&quot;</p>
                <div className="font-serif font-bold text-luxury-black">— {t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Event Packages */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Event Packages" 
            subtitle="Tailored for You" 
            description="Choose a package that fits your needs or contact us for a custom luxury experience."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  'p-12 rounded-[2.5rem] flex flex-col transition-all duration-500',
                  pkg.highlight 
                    ? 'bg-luxury-black text-white shadow-[0_20px_50px_rgba(231,84,128,0.3)] scale-105 relative z-10 border-2 border-luxury-pink' 
                    : 'bg-neutral-50 text-luxury-black border border-neutral-200'
                )}
              >
                <h3 className={cn(
                  'text-3xl font-serif font-bold mb-2',
                  pkg.highlight ? 'text-luxury-pink' : 'text-luxury-black'
                )}>{pkg.name}</h3>
                <div className="text-xl font-medium mb-8 opacity-80">{pkg.price}</div>
                <ul className="space-y-4 mb-12 flex-grow">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-center space-x-3 text-sm">
                      <CheckCircle2 size={18} className="text-luxury-pink shrink-0" />
                      <span className="opacity-80">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  href="/contact"
                  className={cn(
                    'w-full py-4 rounded-full font-bold uppercase tracking-widest text-center transition-all',
                    pkg.highlight 
                      ? 'bg-luxury-pink text-white hover:bg-white hover:text-luxury-pink' 
                      : 'bg-luxury-black text-white hover:bg-luxury-pink'
                  )}
                >
                  Select Package
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Process Section */}
      <section className="py-24 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="How We Work" 
            subtitle="Our Process" 
          />
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-luxury-pink/20 -translate-y-1/2" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
              {processSteps.map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="text-center space-y-6"
                >
                  <div className="w-16 h-16 bg-white border-4 border-luxury-pink rounded-full flex items-center justify-center mx-auto text-2xl font-serif font-bold text-luxury-pink shadow-xl">
                    {idx + 1}
                  </div>
                  <h4 className="text-xl font-serif font-bold text-luxury-black">{step.title}</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Instagram Feed */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <SectionHeading 
              title="Follow Our Journey" 
              subtitle="Instagram Feed" 
              centered={false}
            />
            <a 
              href="https://www.instagram.com/faddyluxeevents/" 
              target="_blank" 
              className="flex items-center space-x-3 bg-luxury-pink text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-luxury-black transition-all shadow-lg"
            >
              <Instagram size={20} />
              <span>@faddyluxeevents</span>
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <motion.div
                key={i}
                whileHover={{ scale: 0.98 }}
                className="relative aspect-square rounded-2xl overflow-hidden shadow-md group"
              >
                <Image 
                  src={`https://picsum.photos/seed/insta${i}/600/600`} 
                  alt="Instagram Post" 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-luxury-pink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-white" size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CTA Section */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto bg-luxury-black rounded-[3rem] overflow-hidden relative p-16 md:p-24 text-center"
        >
          <div className="absolute inset-0 z-0">
            <Image 
              src="https://picsum.photos/seed/cta-bg/1920/600" 
              alt="CTA Background" 
              fill 
              className="object-cover opacity-30"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-luxury-pink/10 mix-blend-overlay" />
          </div>
          <div className="relative z-10 space-y-8">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-luxury-pink font-script text-4xl md:text-5xl block"
            >
              Let&apos;s Make Your Event Magical
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight"
            >
              Ready to Start Planning?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-neutral-300 max-w-2xl mx-auto"
            >
              Contact our expert team today and let&apos;s create an unforgettable experience tailored just for you.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link 
                href="/contact" 
                className="inline-block px-12 py-5 bg-luxury-pink text-white rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-luxury-pink transition-all transform hover:scale-110 shadow-2xl"
              >
                Book Now
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
