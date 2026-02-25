'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import SectionHeading from '@/components/SectionHeading';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! Our team will contact you shortly.');
    setFormState({ name: '', email: '', phone: '', eventType: 'Wedding', message: '' });
  };

  return (
    <main>
      <Navbar />
      <WhatsAppButton />

      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center bg-luxury-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-luxury-pink/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glitter-silver/10 rounded-full blur-[150px]" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-luxury-pink font-script text-4xl block mb-4"
          >
            Let&apos;s Connect
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif font-bold text-white"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-neutral-50 p-10 md:p-16 rounded-[3rem] shadow-xl border border-neutral-100"
            >
              <SectionHeading 
                title="Send an Inquiry" 
                subtitle="Get a Quote" 
                centered={false}
              />
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-neutral-500 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-luxury-pink transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-neutral-500 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-luxury-pink transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-neutral-500 ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({...formState, phone: e.target.value})}
                      className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-luxury-pink transition-colors"
                      placeholder="+1 (234) 567-890"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-neutral-500 ml-1">Event Type</label>
                    <select 
                      value={formState.eventType}
                      onChange={(e) => setFormState({...formState, eventType: e.target.value})}
                      className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-luxury-pink transition-colors appearance-none"
                    >
                      <option>Wedding</option>
                      <option>Birthday</option>
                      <option>Bridal Shower</option>
                      <option>Corporate Event</option>
                      <option>Themed Party</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500 ml-1">Your Message</label>
                  <textarea 
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-white border border-neutral-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-luxury-pink transition-colors resize-none"
                    placeholder="Tell us about your dream event..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-luxury-pink text-white py-5 rounded-full font-bold uppercase tracking-widest hover:bg-luxury-black transition-all shadow-xl flex items-center justify-center space-x-3 group"
                >
                  <span>Send Message</span>
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <SectionHeading 
                  title="Get in Touch" 
                  subtitle="Contact Info" 
                  centered={false}
                />
                <div className="space-y-6">
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-luxury-pink/10 rounded-2xl flex items-center justify-center shrink-0">
                      <MapPin className="text-luxury-pink" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-luxury-black mb-1">Our Studio</h4>
                      <p className="text-neutral-500">123 Luxury Lane, Elite District, NY 10001</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-luxury-pink/10 rounded-2xl flex items-center justify-center shrink-0">
                      <Phone className="text-luxury-pink" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-luxury-black mb-1">Call Us</h4>
                      <p className="text-neutral-500">+1 (234) 567-890</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-luxury-pink/10 rounded-2xl flex items-center justify-center shrink-0">
                      <Mail className="text-luxury-pink" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-serif font-bold text-luxury-black mb-1">Email Us</h4>
                      <p className="text-neutral-500">hello@faddyluxe.com</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <h4 className="text-lg font-serif font-bold text-luxury-black mb-6">Follow Our Socials</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="w-14 h-14 rounded-2xl border border-neutral-200 flex items-center justify-center hover:bg-luxury-pink hover:border-luxury-pink hover:text-white transition-all text-neutral-600">
                      <Instagram size={24} />
                    </a>
                    <a href="#" className="w-14 h-14 rounded-2xl border border-neutral-200 flex items-center justify-center hover:bg-luxury-pink hover:border-luxury-pink hover:text-white transition-all text-neutral-600">
                      <Facebook size={24} />
                    </a>
                    <a href="#" className="w-14 h-14 rounded-2xl border border-neutral-200 flex items-center justify-center hover:bg-luxury-pink hover:border-luxury-pink hover:text-white transition-all text-neutral-600">
                      <MessageCircle size={24} />
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="h-[350px] bg-neutral-100 rounded-[3rem] overflow-hidden relative shadow-inner border border-neutral-200"
              >
                <div className="absolute inset-0 flex items-center justify-center text-neutral-400 flex-col space-y-4">
                  <MapPin size={48} />
                  <span className="font-bold uppercase tracking-widest text-sm">Google Maps Embed Placeholder</span>
                </div>
                {/* In a real app, you'd use an iframe here */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1645712345678!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
