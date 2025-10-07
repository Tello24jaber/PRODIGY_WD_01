'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsSubmitting(false);
    setShowToast(true);
    setEmail('');

    // Hide toast after 3 seconds
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <section id="cta" className="py-20 md:py-32 bg-gradient-to-b from-primary/5 dark:from-primary-dark/5 to-surface dark:to-surface-dark">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink dark:text-ink-dark mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted dark:text-muted-dark mb-10 max-w-2xl mx-auto">
            Join thousands of businesses already using ProdigyTech to transform their
            operations. Start your free trial today.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-6 py-4 rounded-lg border-2 border-border dark:border-border-dark focus:border-primary dark:focus:border-primary-dark focus:outline-none text-ink dark:text-ink-dark bg-surface dark:bg-surface-card-dark transition-colors"
                aria-label="Email address"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 bg-primary dark:bg-primary-dark hover:bg-primary-hover dark:hover:bg-primary text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap"
              >
                {isSubmitting ? 'Submitting...' : 'Get Started'}
              </button>
            </div>
            <p className="text-sm text-muted dark:text-muted-dark mt-4">
              No credit card required. Cancel anytime.
            </p>
          </form>
        </motion.div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 bg-primary dark:bg-primary-dark text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 z-50"
            role="alert"
            aria-live="polite"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-medium">You're on the list! Check your email.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}