'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prodigyUrl = 'https://prodigyinfotech.dev';

  const footerLinks = {
    Product: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: prodigyUrl },
      { label: 'Security', href: prodigyUrl },
      { label: 'Roadmap', href: prodigyUrl },
    ],
    Company: [
      { label: 'About', href: prodigyUrl },
      { label: 'Blog', href: prodigyUrl },
      { label: 'Careers', href: `${prodigyUrl}/careers` },
      { label: 'Press', href: prodigyUrl },
    ],
    Resources: [
      { label: 'Documentation', href: prodigyUrl },
      { label: 'Help Center', href: prodigyUrl },
      { label: 'Community', href: prodigyUrl },
      { label: 'Contact', href: `${prodigyUrl}/contact` },
    ],
    Legal: [
      { label: 'Privacy', href: prodigyUrl },
      { label: 'Terms', href: prodigyUrl },
      { label: 'Cookies', href: prodigyUrl },
      { label: 'Licenses', href: prodigyUrl },
    ],
  };

  const socialLinks = [
    { name: 'twitter', url: 'https://twitter.com/prodigyinfotech', icon: 'M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84' },
    { name: 'github', url: 'https://github.com/prodigyinfotech', icon: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' },
    { name: 'linkedin', url: 'https://www.linkedin.com/company/prodigy-infotech', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  ];

  return (
    <footer className="bg-ink dark:bg-surface-card-dark text-ink-dark border-t border-muted/20 dark:border-border-dark">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a 
              href={prodigyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-bold text-primary dark:text-primary-dark mb-4 inline-block hover:text-primary-hover dark:hover:text-primary transition-colors"
            >
              ProdigyTech
            </a>
            <p className="text-muted-dark text-sm leading-relaxed">
              Modern solutions for modern problems. Built with care.
            </p>
            <a
              href={prodigyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm text-accent dark:text-accent-dark hover:text-accent-dark dark:hover:text-accent transition-colors"
            >
              Visit Prodigy InfoTech →
            </a>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-ink-dark mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      onClick={link.href.startsWith('#') ? (e) => {
                        e.preventDefault();
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      } : undefined}
                      className="text-muted-dark hover:text-ink-dark transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-muted/20 dark:border-border-dark flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-dark text-sm">
            © {new Date().getFullYear()} ProdigyTech. All rights reserved. | Internship Project for{' '}
            <a 
              href={prodigyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent dark:text-accent-dark hover:text-accent-dark dark:hover:text-accent transition-colors"
            >
              Prodigy InfoTech
            </a>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-dark hover:text-primary dark:hover:text-primary-dark transition-colors"
                aria-label={`Follow Prodigy InfoTech on ${social.name}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d={social.icon} fillRule="evenodd" clipRule="evenodd" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-primary dark:bg-primary-dark hover:bg-primary-hover dark:hover:bg-primary text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 z-40"
            aria-label="Back to top"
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
              <path d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}