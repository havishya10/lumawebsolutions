"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PersonalizedGreeting } from '@/components/personalized-greeting';

const specialties = [
  { name: "Sleek Designs", color: "hsl(238, 52%, 50%)" },
  { name: "Fast APIs", color: "hsl(326, 100%, 50%)" },
  { name: "Happy Users", color: "hsl(150, 60%, 50%)" },
  { name: "Strong Brands", color: "hsl(45, 100%, 50%)" },
];

export function HeroSection() {
  const [currentSpecialty, setCurrentSpecialty] = useState(0);
  const [bgHue, setBgHue] = useState(238);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSpecialty((prev) => (prev + 1) % specialties.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  
  useEffect(() => {
    // A more subtle background effect that shifts hue
    setBgHue((prevHue) => (prevHue + 45) % 360);
  }, [currentSpecialty]);


  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <motion.div
        className="absolute inset-0 z-0"
        animate={{ 
          background: `radial-gradient(circle at center, hsl(${bgHue}, 50%, 20%) 0%, hsl(0, 0%, 0%) 70%)`
        }}
        transition={{ duration: 3, ease: "easeInOut" }}
        style={{ opacity: 0.15 }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0" />
      
      <div className="container mx-auto px-4 md:px-6 text-center z-10">
        <div className="mb-4 h-8 flex items-center justify-center">
           <PersonalizedGreeting />
        </div>
        
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Building Digital Experiences with
        </motion.h1>

        <div className="h-16 md:h-24 lg:h-28 mt-2 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSpecialty}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center"
            >
                <h2
                  className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent"
                  style={{
                      backgroundImage: `linear-gradient(90deg, ${specialties[currentSpecialty].color}, hsl(var(--accent)))`
                  }}
                >
                  {specialties[currentSpecialty].name}
                </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.p 
          className="max-w-2xl mx-auto mt-6 text-lg text-foreground/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          We are Luma Solutions, a web development agency crafting beautiful, modern, and high-performance websites.
        </motion.p>

        <motion.div
          className="mt-8 flex justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button size="lg" asChild variant="default" className="bg-primary hover:bg-primary/90">
            <Link href="#projects">View Our Work</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </motion.div>
      </div>
      
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <ArrowDown className="h-6 w-6 text-foreground/50 animate-bounce" />
      </motion.div>
    </section>
  );
}
