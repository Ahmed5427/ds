'use client';

import { motion } from 'framer-motion';

export default function TextReveal({ text, className = '' }: { text: string; className?: string }) {
  const words = text.split(' ');

  return (
    <div className={`overflow-hidden ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: i * 0.05,
            ease: [0.21, 0.47, 0.32, 0.98]
          }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
