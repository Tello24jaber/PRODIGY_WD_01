'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Testimonial() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="testimonial" className="py-20 md:py-32 bg-gradient-to-b from-surface dark:from-surface-dark to-primary/5 dark:to-primary-dark/5">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-surface-card dark:bg-surface-card-dark border border-primary/20 dark:border-primary-dark/30 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="flex items-center justify-center mb-8">
              <svg
                className="w-12 h-12 text-accent dark:text-accent-dark"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <blockquote className="text-center">
              <p className="text-xl md:text-2xl text-ink dark:text-ink-dark font-medium mb-8 leading-relaxed">
                ProdigyTech transformed our business operations completely. The platform is
                intuitive, powerful, and their support team is exceptional. We've seen a 300%
                increase in productivity since implementation.
              </p>

              <footer className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent dark:from-primary-dark dark:to-accent-dark rounded-full mb-4 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  SJ
                </div>
                <cite className="not-italic">
                  <div className="text-lg font-semibold text-ink dark:text-ink-dark">Sarah Johnson</div>
                  <div className="text-muted dark:text-muted-dark">CEO, TechVentures Inc.</div>
                </cite>
              </footer>
            </blockquote>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-12 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-4xl font-bold text-primary dark:text-primary-dark mb-2">500+</div>
              <div className="text-muted dark:text-muted-dark">Happy Clients</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-4xl font-bold text-primary dark:text-primary-dark mb-2">99.9%</div>
              <div className="text-muted dark:text-muted-dark">Uptime</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="text-4xl font-bold text-primary dark:text-primary-dark mb-2">24/7</div>
              <div className="text-muted dark:text-muted-dark">Support</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}