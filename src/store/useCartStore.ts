import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MenuItem } from '@/data/menu';

export interface CartItem extends MenuItem {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  tableNumber: string | null;
  customerName: string | null;
  orderSent: boolean;
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  setTableNumber: (table: string | null) => void;
  setCustomerName: (name: string | null) => void;
  setOrderSent: (sent: boolean) => void;
  resetQRState: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      tableNumber: null,
      customerName: null,
      orderSent: false,

      setTableNumber: (table) => set({ tableNumber: table }),
      setCustomerName: (name) => set({ customerName: name }),
      setOrderSent: (sent) => set({ orderSent: sent }),
      resetQRState: () => set({ tableNumber: null, customerName: null, orderSent: false }),
      
      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity: 1 }] };
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }));
      },

      increaseQuantity: (id) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }));
      },

      decreaseQuantity: (id) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id && i.quantity > 1 ? { ...i, quantity: i.quantity - 1 } : i
          ).filter(i => i.quantity > 0),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getCartTotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },

      getCartCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'abu-restaurant-cart',
    }
  )
);
