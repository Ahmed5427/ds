'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface MetricCardProps {
  value: string;
  label: string;
  sublabel: string;
  delay?: number;
}

export default function MetricCard({ value, label, sublabel, delay = 0 }: MetricCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: delay + 0.2 }}
        className="relative inline-block"
      >
        <div className="text-6xl font-outfit font-bold text-transparent bg-clip-text bg-gradient-to-br from-copper-400 to-copper-600 mb-3">
          {value}
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 blur-2xl bg-copper-500/20 -z-10" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: delay + 0.4 }}
        className="text-white font-inter font-medium text-lg mb-2"
      >
        {label}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: delay + 0.5 }}
        className="text-gray-400 font-inter text-sm"
      >
        {sublabel}
      </motion.div>
    </motion.div>
  );
}
