"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, X, Plus, Minus, Send } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useSearchParams } from "next/navigation";

interface CartDrawerProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function CartDrawer({ isOpen, setIsOpen }: CartDrawerProps) {
  const [isClient, setIsClient] = useState(false);
  const cart = useCartStore();
  const searchParams = useSearchParams();
  const tableNumber = cart.tableNumber || searchParams.get("table");
  const customerName = cart.customerName;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppOrder = () => {
    const phone = "919499912508";
    
    let message = `New Order\n\n`;
    message += `Customer:\n${customerName || "Guest"}\n\n`;
    message += `Table:\n${tableNumber || "Takeaway / Not Specified"}\n\n`;
    
    message += `Items:\n`;
    cart.items.forEach(item => {
      message += `${item.name} x${item.quantity}\n`;
    });
    
    message += `\nTotal:\n₹${cart.getCartTotal()}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, "_blank");
    
    cart.setOrderSent(true);
    cart.clearCart();
    setIsOpen(false);
  };

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-abu-gray border-l border-white/10 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-abu-gold" />
                <h2 className="text-xl font-serif text-white">Your Order</h2>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="text-white/70" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-white/50 space-y-4">
                  <ShoppingBag size={48} className="opacity-20" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div key={item.id} className="flex gap-4">

                    <div className="flex-1">
                      <h4 className="font-medium text-white mb-1">{item.name}</h4>
                      <p className="text-abu-gold font-medium mb-2">₹{item.price}</p>
                      <div className="flex items-center gap-3 bg-black/40 rounded-full w-fit px-3 py-1 border border-white/5">
                        <button 
                          onClick={() => cart.decreaseQuantity(item.id)}
                          className="text-white/70 hover:text-white"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => cart.increaseQuantity(item.id)}
                          className="text-white/70 hover:text-white"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-abu-black">
                <div className="flex justify-between items-center mb-6 text-lg">
                  <span className="text-white/80">Grand Total</span>
                  <span className="font-serif text-2xl text-abu-gold">₹{cart.getCartTotal()}</span>
                </div>
                
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-4 bg-green-600 hover:bg-green-500 text-white rounded-xl font-medium text-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-900/20"
                >
                  <Send size={20} />
                  Order via WhatsApp
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
