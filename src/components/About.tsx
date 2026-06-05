"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-abu-black relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] w-[80%] border border-white/10"
            >
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-10 -right-4 md:right-0 z-20 rounded-2xl overflow-hidden shadow-2xl aspect-square w-3/5 border-4 border-abu-black"
            >
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" 
                alt="Dining Experience" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Decoration */}
            <div className="absolute top-10 -left-10 w-32 h-32 bg-abu-gold/10 rounded-full blur-3xl -z-10" />
          </div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-12 bg-abu-gold"></span>
              <span className="text-abu-gold font-medium tracking-widest uppercase text-sm">Our Story</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              A Legacy of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-abu-gold to-abu-gold-light">
                Culinary Excellence
              </span>
            </h2>
            
            <div className="glass p-8 rounded-2xl border-l-4 border-l-abu-gold mb-8">
              <p className="text-lg text-white/80 leading-relaxed">
                {"New Abu Restaurant is a premium multi-cuisine restaurant in Chennai known for authentic biryani, tandoori dishes, Chinese cuisine, shawarma, and flavorful meals crafted with quality ingredients."}
              </p>
            </div>
            
            <div className="flex items-center gap-12">
              <div className="flex flex-col">
                <span className="text-4xl font-serif text-abu-gold mb-2">10+</span>
                <span className="text-white/60 text-sm uppercase tracking-wider">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-serif text-abu-gold mb-2 flex items-center">
                  4.8 <Star className="w-5 h-5 ml-1 fill-current" />
                </span>
                <span className="text-white/60 text-sm uppercase tracking-wider">Customer Rating</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
