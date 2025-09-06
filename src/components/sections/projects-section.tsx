"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

const projects = [
  {
    title: 'E-commerce Platform',
    description: 'A cutting-edge online store for a fashion brand.',
    image: 'https://picsum.photos/600/400?random=1',
    hint: 'store fashion'
  },
  {
    title: 'SaaS Dashboard',
    description: 'Data analytics and visualization for a tech startup.',
    image: 'https://picsum.photos/600/400?random=2',
    hint: 'data analytics'
  },
  {
    title: 'Corporate Website',
    description: 'A sleek and professional site for a financial firm.',
    image: 'https://picsum.photos/600/400?random=3',
    hint: 'corporate finance'
  },
  {
    title: 'Mobile App Landing Page',
    description: 'Marketing page for a new productivity application.',
    image: 'https://picsum.photos/600/400?random=4',
    hint: 'mobile app'
  },
];

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

export function ProjectsSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tighter"
            initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            Our Work
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Check out some of the projects we are proud of.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Card className="overflow-hidden rounded-lg group bg-card/50 border-border/50">
                <motion.div className="relative" whileHover="visible" initial="hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={project.hint}
                  />
                  <motion.div
                    className="absolute inset-0 bg-black/70 flex flex-col justify-end p-6"
                    variants={overlayVariants}
                  >
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    <p className="text-white/80 mt-2">{project.description}</p>
                    <div className="mt-4 flex items-center text-accent">
                      <span>View Project</span>
                      <ArrowUpRight className="ml-2 h-5 w-5" />
                    </div>
                  </motion.div>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
