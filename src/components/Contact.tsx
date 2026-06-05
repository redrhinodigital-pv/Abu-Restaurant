"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-abu-black relative border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="h-[1px] w-8 bg-abu-gold"></span>
            <span className="text-abu-gold font-medium tracking-widest uppercase text-sm">Visit Us</span>
            <span className="h-[1px] w-8 bg-abu-gold"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl font-bold text-white"
          >
            Contact & Location
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass p-8 rounded-2xl flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 rounded-full bg-abu-gold/10 flex items-center justify-center text-abu-gold mb-6 group-hover:scale-110 transition-transform">
              <MapPin size={28} />
            </div>
            <h3 className="text-xl font-serif text-white mb-3">Address</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              No. 570/680,<br />
              Poonamallee High Road,<br />
              Aminjikarai, Chennai – 600029
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-2xl flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 rounded-full bg-abu-gold/10 flex items-center justify-center text-abu-gold mb-6 group-hover:scale-110 transition-transform">
              <Phone size={28} />
            </div>
            <h3 className="text-xl font-serif text-white mb-3">Phone</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Call us or order via WhatsApp
            </p>
            <a href="tel:+919499912508" className="text-abu-gold hover:text-abu-gold-light font-medium text-lg">
              +91 9499912508
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass p-8 rounded-2xl flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 rounded-full bg-abu-gold/10 flex items-center justify-center text-abu-gold mb-6 group-hover:scale-110 transition-transform">
              <Mail size={28} />
            </div>
            <h3 className="text-xl font-serif text-white mb-3">Email</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              For catering and bulk orders
            </p>
            <a href="mailto:Jannathsaleem4@gmail.com" className="text-abu-gold hover:text-abu-gold-light font-medium text-sm break-all">
              Jannathsaleem4@gmail.com
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass p-8 rounded-2xl flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 rounded-full bg-abu-gold/10 flex items-center justify-center text-abu-gold mb-6 group-hover:scale-110 transition-transform">
              <Clock size={28} />
            </div>
            <h3 className="text-xl font-serif text-white mb-3">Opening Hours</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Monday - Sunday<br />
              11:00 AM - 11:30 PM
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
