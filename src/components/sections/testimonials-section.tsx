"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: 'Jane Doe',
    title: 'CEO, Fashion Co.',
    quote: "Luma Solutions transformed our online presence. Their attention to detail and creative vision is unparalleled. We've seen a 200% increase in engagement!",
    avatar: 'https://picsum.photos/100/100?random=5',
    initials: 'JD',
    rating: 5,
  },
  {
    name: 'John Smith',
    title: 'Founder, TechStart',
    quote: 'Working with this team was a breeze. They delivered a high-performance dashboard that exceeded all our expectations. Highly recommended.',
    avatar: 'https://picsum.photos/100/100?random=6',
    initials: 'JS',
    rating: 5,
  },
  {
    name: 'Emily White',
    title: 'CFO, Finance Firm',
    quote: "The new corporate website is professional, sleek, and perfectly represents our brand. The process was smooth from start to finish.",
    avatar: 'https://picsum.photos/100/100?random=7',
    initials: 'EW',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold tracking-tighter"
            initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            What Our Clients Say
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-muted-foreground"
            initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We're proud to have happy clients.
          </motion.p>
        </div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-lg mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <div className="p-4">
                    <Card className="bg-transparent border-0 shadow-none">
                      <CardContent className="flex flex-col items-center text-center p-6 gap-4">
                        <div className="flex gap-1 text-yellow-400">
                          {Array(testimonial.rating).fill(0).map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                        </div>
                        <p className="text-lg italic text-foreground/80 mt-2">"{testimonial.quote}"</p>
                        <div className="flex items-center gap-4 mt-6">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person headshot" />
                            <AvatarFallback>{testimonial.initials}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-base">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-[-50px]" />
            <CarouselNext className="right-[-50px]" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
