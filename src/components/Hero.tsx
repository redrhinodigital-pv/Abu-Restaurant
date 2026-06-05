"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";


export function Hero() {

  const scrollToMenu = () => {
    const element = document.getElementById("menu");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80" 
          alt="Restaurant Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-abu-black" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center mt-20">

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          Authentic Multi Cuisine <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-abu-gold to-abu-gold-light">
            Restaurant
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Experience rich flavors of Mughalai, Tandoori, Chinese & Shawarma dishes in the heart of Chennai.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={scrollToMenu}
            className="w-full sm:w-auto px-8 py-4 bg-abu-gold hover:bg-abu-gold-light text-black font-semibold rounded-full transition-all flex items-center justify-center gap-2 transform hover:scale-105"
          >
            View Menu
            <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce cursor-pointer"
        onClick={scrollToMenu}
      >
        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-black/20 backdrop-blur-sm text-white/50 hover:text-abu-gold hover:border-abu-gold transition-colors">
          <ChevronDown size={20} />
        </div>
      </motion.div>
    </section>
  );
}
