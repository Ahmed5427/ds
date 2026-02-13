'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function ParallaxHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={ref} className="relative h-screen overflow-hidden bg-charcoal-900">
      {/* Background gradient with parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 -z-10"
      >
        <div className="w-full h-[120vh] bg-gradient-to-br from-charcoal-800 via-charcoal-900 to-charcoal-950" />
        {/* Subtle copper accent gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-copper-500/10 via-transparent to-copper-400/5" />
      </motion.div>

      {/* Animated geometric pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 border border-copper-500 rounded-full" />
        <div className="absolute bottom-20 left-20 w-80 h-80 border border-copper-400 rounded-full" />
      </div>

      {/* Content with fade */}
      <motion.div 
        style={{ opacity }}
        className="flex items-center justify-center h-full px-8"
      >
        <div className="text-center text-white max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <div className="inline-block px-6 py-2 border border-copper-500/30 rounded-full bg-copper-500/5 backdrop-blur-sm mb-8">
              <span className="text-copper-400 text-sm font-inter tracking-wider uppercase">
                Luxury Hospitality Meets AI
              </span>
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-7xl font-outfit font-light mb-6 leading-tight"
          >
            Transform Room Service Into
            <br />
            <span className="text-copper-400 font-normal">Your Most Profitable Channel</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-xl font-inter text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            AI-powered voice and chat ordering that delivers 60-75% profit margins 
            while reducing labor costs by 94-98%
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex gap-6 justify-center"
          >
            <button className="px-8 py-4 bg-copper-500 hover:bg-copper-600 text-white font-inter font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-copper-500/25">
              Download Brochure
            </button>
            <button className="px-8 py-4 border-2 border-copper-500/50 hover:border-copper-500 text-white font-inter font-medium rounded-lg transition-all duration-300 hover:bg-copper-500/10">
              Schedule Demo
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-copper-500/50 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-2 bg-copper-500 rounded-full" />
        </motion.div>
      </motion.div>
    </div>
  );
}
