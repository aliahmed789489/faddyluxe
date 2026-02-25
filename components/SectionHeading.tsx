'use client';

import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

import RevealText from './RevealText';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  description,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn(
      'mb-16 space-y-4',
      centered ? 'text-center' : 'text-left'
    )}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-luxury-pink font-script text-3xl block"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn(
          'text-4xl md:text-5xl font-serif font-bold tracking-tight',
          light ? 'text-white' : 'text-luxury-black'
        )}
      >
        {title}
      </motion.h2>
      {description && (
        <RevealText 
          text={description}
          className={cn(
            'max-w-2xl mx-auto text-lg leading-relaxed justify-center',
            light ? 'text-neutral-300' : 'text-neutral-600',
            !centered && 'mx-0 justify-start'
          )}
          delay={0.2}
        />
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={cn(
          'h-1 w-24 bg-luxury-pink mx-auto mt-6',
          !centered && 'mx-0'
        )}
      />
    </div>
  );
}
