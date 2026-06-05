"use client";

import { useState, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Plus, Minus, Search } from "lucide-react";
import { menuData, MENU_CATEGORIES } from "@/data/menu";
import { useCartStore } from "@/store/useCartStore";

export function Menu() {
  const pathname = usePathname();
  const isOrderPage = pathname === "/order";
  const [activeCategory, setActiveCategory] = useState<string>(MENU_CATEGORIES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const cart = useCartStore();
  const searchParams = useSearchParams();
  const tableParam = searchParams.get("table");

  const {
    tableNumber,
    setTableNumber,
    customerName,
    setCustomerName,
    orderSent,
    setOrderSent
  } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [nameInput, setNameInput] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (tableParam) {
      setTableNumber(tableParam);
    }
  }, [tableParam, setTableNumber]);

  const shouldShowPopup = mounted && isOrderPage && !customerName;

  const [tableInput, setTableInput] = useState("");
  useEffect(() => {
    if (tableNumber) {
      const timer = setTimeout(() => {
        setTableInput(tableNumber);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [tableNumber]);

  const SHOW_IMAGES = false; // Set to true to show food images with lazy loading

  const filteredMenu = menuData.filter(item => {
    const matchesCategory = activeCategory === "ALL" ? true : item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-24 bg-abu-black relative min-h-screen">
      {/* Welcome Name Popup Modal */}
      {shouldShowPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
          <div className="glass w-full max-w-md p-8 rounded-3xl border border-white/10 shadow-2xl text-center">
            <div className="w-16 h-16 bg-abu-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-abu-gold/20">
              <span className="text-3xl">🍽️</span>
            </div>
            
            <h3 className="font-serif text-2xl font-bold text-white mb-2">Welcome to New Abu Restaurant</h3>
            <p className="text-white/60 text-sm mb-6">
              {tableNumber 
                ? `Please enter your name to start ordering from Table ${tableNumber}`
                : "Please enter your name and table number to start ordering"}
            </p>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              if (nameInput.trim()) {
                setCustomerName(nameInput.trim());
                if (tableInput) {
                  setTableNumber(tableInput);
                }
              }
            }} className="space-y-4">
              <div className="space-y-2 text-left">
                <label className="text-white/50 text-xs font-semibold uppercase tracking-wider block ml-1">
                  Your Name
                </label>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-abu-gold focus:bg-white/10 transition-all text-center text-lg font-medium"
                />
              </div>

              {!tableNumber && (
                <div className="space-y-2 text-left">
                  <label className="text-white/50 text-xs font-semibold uppercase tracking-wider block ml-1">
                    Select Table Number
                  </label>
                  <select
                    value={tableInput}
                    onChange={(e) => setTableInput(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-abu-gold focus:bg-white/10 transition-all text-center text-lg font-medium"
                  >
                    <option value="" disabled>-- Select Table --</option>
                    <option value="1">Table 1</option>
                    <option value="2">Table 2</option>
                    <option value="3">Table 3</option>
                    <option value="4">Table 4</option>
                    <option value="5">Table 5</option>
                    <option value="6">Table 6</option>
                  </select>
                </div>
              )}
              
              <button 
                type="submit"
                disabled={!nameInput.trim() || (!tableNumber && !tableInput)}
                className="w-full py-3.5 mt-2 rounded-xl bg-abu-gold hover:bg-abu-gold-light disabled:opacity-50 text-black text-base font-semibold transition-all shadow-lg shadow-abu-gold/20 cursor-pointer"
              >
                Start Ordering
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Success Modal */}
      {mounted && orderSent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md px-4">
          <div className="glass w-full max-w-md p-8 rounded-3xl border border-white/10 shadow-2xl text-center">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20 text-green-500">
              <svg className="w-10 h-10 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h3 className="font-serif text-3xl font-bold text-white mb-3">Order Sent Successfully!</h3>
            <p className="text-white/70 mb-8 leading-relaxed">Your order has been sent to our service team. Please wait at your table while we prepare your food.</p>
            
            <button 
              onClick={() => setOrderSent(false)}
              className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-base font-semibold transition-all border border-white/10 cursor-pointer"
            >
              Back to Menu
            </button>
          </div>
        </div>
      )}

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-abu-gold via-abu-black to-abu-black pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-abu-gold"></span>
            <span className="text-abu-gold font-medium tracking-widest uppercase text-sm">Discover</span>
            <span className="h-[1px] w-8 bg-abu-gold"></span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
            Our Menu
          </h2>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search dishes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-white placeholder-white/40 focus:outline-none focus:border-abu-gold focus:bg-white/10 transition-all"
            />
          </div>
        </div>

        {/* Sticky Categories Bar */}
        <div className="sticky top-[72px] md:top-[80px] z-30 bg-abu-black/95 backdrop-blur-md py-4 mb-8 -mx-4 px-4 md:mx-0 md:px-0 border-b border-white/5 no-scrollbar flex overflow-x-auto gap-3">
          <button
            onClick={() => setActiveCategory("ALL")}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer ${
              activeCategory === "ALL" 
                ? "bg-abu-gold text-black shadow-lg shadow-abu-gold/20 font-semibold" 
                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            All Items
          </button>
          {MENU_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer ${
                activeCategory === category 
                  ? "bg-abu-gold text-black shadow-lg shadow-abu-gold/20 font-semibold" 
                  : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredMenu.map(item => {
            const cartItem = cart.items.find(i => i.id === item.id);
            const quantity = cartItem ? cartItem.quantity : 0;

            return (
              <div
                key={item.id}
                className="glass rounded-2xl overflow-hidden group hover:-translate-y-1 hover:border-abu-gold/20 transition-all duration-300 flex flex-col justify-between h-full border border-white/5"
              >
                {/* Optional Image */}
                {SHOW_IMAGES && (
                  <div className="relative h-48 overflow-hidden bg-white/5">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-5 flex flex-col justify-between h-full flex-grow gap-4">
                  <div>
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <h3 className="font-semibold text-base md:text-lg text-white group-hover:text-abu-gold transition-colors line-clamp-2 pr-1">
                        {item.name}
                      </h3>
                      <span className="font-serif text-lg md:text-xl text-abu-gold whitespace-nowrap">₹{item.price}</span>
                    </div>
                    
                    <p className="text-xs md:text-sm text-white/50 line-clamp-2 min-h-[2.5rem] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div>
                    {quantity === 0 ? (
                      <button 
                        onClick={() => cart.addItem(item)}
                        className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-abu-gold hover:text-black border border-white/10 hover:border-abu-gold text-white text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Plus size={16} />
                        Add to Cart
                      </button>
                    ) : (
                      <div className="w-full flex items-center justify-between bg-abu-gold text-black rounded-xl p-1 shadow-lg shadow-abu-gold/20">
                        <button 
                          onClick={() => cart.decreaseQuantity(item.id)}
                          className="p-2 hover:bg-black/10 rounded-lg transition-colors cursor-pointer"
                        >
                          <Minus size={18} />
                        </button>
                        <span className="font-bold w-12 text-center">{quantity}</span>
                        <button 
                          onClick={() => cart.increaseQuantity(item.id)}
                          className="p-2 hover:bg-black/10 rounded-lg transition-colors cursor-pointer"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {filteredMenu.length === 0 && (
          <div className="text-center py-20 text-white/50">
            <p className="text-xl">No dishes found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
}
