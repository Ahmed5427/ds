'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  metrics: string[];
  delay?: number;
}

export default function FeatureCard({ 
  icon, 
  title, 
  description, 
  metrics,
  delay = 0 
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-gradient-to-br from-charcoal-800/50 to-charcoal-900/50 backdrop-blur-sm border border-copper-500/10 rounded-2xl p-8 hover:border-copper-500/30 transition-all duration-500"
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-copper-500/0 to-copper-400/0 group-hover:from-copper-500/5 group-hover:to-copper-400/5 rounded-2xl transition-all duration-500" />
      
      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 5, scale: 1.1 }}
          transition={{ duration: 0.3 }}
          className="w-16 h-16 bg-copper-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-copper-500/20 transition-colors duration-300"
        >
          <div className="text-copper-400 text-3xl">
            {icon}
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-2xl font-outfit font-medium text-white mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 font-inter mb-6 leading-relaxed">
          {description}
        </p>

        {/* Metrics */}
        <div className="space-y-2">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: delay + 0.1 * i }}
              className="flex items-center gap-2 text-sm"
            >
              <div className="w-1.5 h-1.5 bg-copper-500 rounded-full" />
              <span className="text-gray-300 font-inter">{metric}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
