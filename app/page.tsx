'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Testimonial from '@/components/sections/Testimonial';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  useEffect(() => {
    // Set up IntersectionObserver for active nav links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const href = link.getAttribute('href')?.substring(1);
              link.classList.toggle('nav-active', href === id);
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-100px 0px -66%',
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Testimonial />
        <CTA />
      </main>
      <Footer />
    </>
  );
}