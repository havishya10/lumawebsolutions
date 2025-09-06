"use client";

import { motion } from 'framer-motion';
import { Code, Smartphone, ShoppingCart, Rocket, PenTool, BarChart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const services = [
  {
    icon: <Code className="w-10 h-10 text-accent" />,
    title: 'Custom Web Development',
    description: 'Bespoke websites built from scratch to meet your unique business needs.',
  },
  {
    icon: <Smartphone className="w-10 h-10 text-accent" />,
    title: 'Responsive Design',
    description: 'Websites that look and work perfectly on desktops, tablets, and smartphones.',
  },
  {
    icon: <ShoppingCart className="w-10 h-10 text-accent" />,
    title: 'E-commerce Solutions',
    description: 'Powerful online stores to sell your products and grow your business.',
  },
  {
    icon: <Rocket className="w-10 h-10 text-accent" />,
    title: 'Performance Optimization',
    description: 'Blazing-fast websites that provide an excellent user experience and rank higher.',
  },
  {
    icon: <PenTool className="w-10 h-10 text-accent" />,
    title: 'UI/UX Design',
    description: 'Intuitive and beautiful user interfaces that delight your visitors.',
  },
  {
    icon: <BarChart className="w-10 h-10 text-accent" />,
    title: 'SEO & Analytics',
    description: 'Improving your visibility on search engines and tracking your success.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tighter"
            initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            Our Expertise
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We provide a wide range of web services to help your business succeed online.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/50 border-border/50 hover:border-accent transition-all duration-300 hover:bg-card transform hover:-translate-y-2">
                <CardHeader className="items-center text-center p-8">
                  {service.icon}
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                  <CardDescription className="mt-2 text-foreground/60">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
