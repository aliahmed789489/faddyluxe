'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Target, Eye, Trophy, Users } from 'lucide-react';

const team = [
  { name: 'Faddy Luxe', role: 'Founder & Creative Director', image: 'https://picsum.photos/seed/team1/400/500' },
  { name: 'Elena Silver', role: 'Lead Event Planner', image: 'https://picsum.photos/seed/team2/400/500' },
  { name: 'Marcus Gold', role: 'Head of Production', image: 'https://picsum.photos/seed/team3/400/500' },
];

const achievements = [
  { title: '100+', label: 'Luxury Weddings', icon: Trophy },
  { title: '500+', label: 'Themed Parties', icon: Target },
  { title: '50+', label: 'Corporate Clients', icon: Users },
  { title: '12', label: 'Industry Awards', icon: Eye },
];

export default function About() {
  return (
    <main>
      <Navbar />
      <WhatsAppButton />

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-luxury-black">
        <Image 
          src="https://picsum.photos/seed/about-hero/1920/1080" 
          alt="About Faddy Luxe" 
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
            The Art of Celebration
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white"
          >
            Our Story
          </motion.h1>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <SectionHeading 
              title="Where Luxury Meets Passion" 
              subtitle="Our Heritage" 
              centered={false}
            />
            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Founded in 2019, Faddy Luxe Events was born out of a desire to redefine luxury in the event management industry. We believe that every celebration is a unique story waiting to be told, and we are the storytellers.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Our journey started with a small team of passionate designers and has grown into a full-service luxury event firm. We have had the privilege of working with high-profile clients and creating some of the most talked-about events in the region.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                From the initial sketch to the final reveal, our focus remains on quality, elegance, and the &quot;wow&quot; factor that leaves a lasting impression on every guest.
              </motion.p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl mt-12"
            >
              <Image src="https://picsum.photos/seed/story1/600/800" alt="Event Detail" fill className="object-cover" referrerPolicy="no-referrer" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl"
            >
              <Image src="https://picsum.photos/seed/story2/600/800" alt="Event Detail" fill className="object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-neutral-100"
          >
            <div className="w-16 h-16 bg-luxury-pink/10 rounded-2xl flex items-center justify-center mb-8">
              <Eye className="text-luxury-pink" size={32} />
            </div>
            <h3 className="text-3xl font-serif font-bold mb-6 text-luxury-black">Our Vision</h3>
            <p className="text-lg text-neutral-600 leading-relaxed">
              To be the global benchmark for luxury event styling, recognized for our unparalleled creativity, meticulous attention to detail, and ability to create immersive experiences that transcend the ordinary.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-luxury-black p-12 rounded-[2.5rem] shadow-xl text-white"
          >
            <div className="w-16 h-16 bg-luxury-pink/20 rounded-2xl flex items-center justify-center mb-8">
              <Target className="text-luxury-pink" size={32} />
            </div>
            <h3 className="text-3xl font-serif font-bold mb-6">Our Mission</h3>
            <p className="text-lg text-neutral-300 leading-relaxed">
              To provide our clients with bespoke event management services that combine luxury, innovation, and flawless execution, ensuring that every celebration is as unique and special as the people it honors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Meet the Visionaries" 
            subtitle="Our Team" 
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-xl mb-8">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-luxury-black mb-1">{member.name}</h4>
                <p className="text-luxury-pink uppercase tracking-widest text-xs font-bold">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 px-6 bg-luxury-black text-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Our Milestones" 
            subtitle="Achievements" 
            light
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-10 rounded-3xl border border-white/10 hover:border-luxury-pink/50 transition-colors"
              >
                <item.icon className="mx-auto text-luxury-pink mb-6" size={40} />
                <div className="text-5xl font-serif font-bold mb-2">{item.title}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-neutral-400">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BTS Images */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Behind the Magic" 
            subtitle="BTS Moments" 
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg"
              >
                <Image src={`https://picsum.photos/seed/bts${i}/600/800`} alt="Behind the scenes" fill className="object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-neutral-50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-luxury-black">Ready to create your own story?</h2>
          <p className="text-xl text-neutral-600">Let us bring our expertise to your next event.</p>
          <Link 
            href="/contact" 
            className="inline-block px-12 py-5 bg-luxury-pink text-white rounded-full font-bold uppercase tracking-widest hover:bg-luxury-black transition-all shadow-xl"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
