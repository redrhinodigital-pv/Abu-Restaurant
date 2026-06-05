"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { CartDrawer } from "./CartDrawer";

export function Navbar() {
  const pathname = usePathname();
  const isOrderPage = pathname === "/order";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartCount = useCartStore((state) => state.getCartCount());
  const cartTotal = useCartStore((state) => state.getCartTotal());
  const customerName = useCartStore((state) => state.customerName);
  const tableNumber = useCartStore((state) => state.tableNumber);
  
  // To avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollTo = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? "glass border-b border-white/10 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <button onClick={() => scrollTo("#home")} className="flex items-center gap-3 group">
              <img src="/icon.png" alt="New Abu Restaurant Logo" className="h-12 w-auto object-contain transition-transform group-hover:scale-105" />
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-abu-gold tracking-wider">
                  NEW ABU
                </span>
                <span className="text-xs text-white/70 uppercase tracking-[0.2em] font-medium">
                  Restaurant
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Nav / Order Status */}
          {isOrderPage ? (
            <div className="hidden md:flex items-center">
              {mounted && tableNumber && (
                <div className="flex items-center gap-2 bg-abu-gold/15 text-abu-gold px-4 py-1.5 rounded-full border border-abu-gold/25 text-sm font-medium tracking-wide">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-abu-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-abu-gold"></span>
                  </span>
                  <span>Table {tableNumber} {customerName ? `| ${customerName}` : ""}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm font-medium text-white/80 hover:text-abu-gold transition-colors tracking-wide uppercase"
                >
                  {link.name}
                </button>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-4">
            {mounted && isOrderPage && tableNumber && (
              <div className="md:hidden flex items-center gap-1.5 bg-abu-gold/15 text-abu-gold px-3 py-1 rounded-full border border-abu-gold/25 text-[11px] font-medium tracking-wide">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-abu-gold opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-abu-gold"></span>
                </span>
                <span>T-{tableNumber} {customerName ? `| ${customerName.split(' ')[0]}` : ""}</span>
              </div>
            )}
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white/90 hover:text-abu-gold transition-colors"
            >
              <ShoppingBag size={24} />
              {mounted && cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-abu-gold text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full transform translate-x-1 -translate-y-1">
                  {cartCount}
                </span>
              )}
            </button>
            
            {!isOrderPage && (
              <button 
                className="md:hidden p-2 text-white/90"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {!isOrderPage && isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-abu-black z-30 pt-24 px-4 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-2xl font-serif text-white/90 hover:text-abu-gold text-left py-4 border-b border-white/10"
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} setIsOpen={setIsCartOpen} />

      {/* Floating Sticky Cart Button for Mobile */}
      {mounted && cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-6 right-6 z-40 md:hidden">
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 bg-abu-gold hover:bg-abu-gold-light text-black px-6 py-4.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-abu-gold-light/20 font-medium"
          >
            <div className="relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-black text-abu-gold text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            </div>
            <span className="font-semibold text-sm">View Cart</span>
            <span className="font-serif font-bold text-xs bg-black/20 text-black px-2 py-0.5 rounded-md">
              ₹{cartTotal}
            </span>
          </button>
        </div>
      )}
    </>
  );
}
