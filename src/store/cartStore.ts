import { create } from "zustand";

export interface CartItem {
  vendorId: string;
  vendorName: string;
  vendorType: "street" | "restaurant" | "theatre";
  itemId: string;
  itemName: string;
  price: number;
  quantity: number;
  color?: string; // Token color for street vendors
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (vendorId: string, itemId: string) => void;
  updateQuantity: (vendorId: string, itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  getVendorItems: (vendorId: string) => CartItem[];
}

/**
 * Zustand store for managing cart state
 * Handles adding, removing, and updating cart items
 */
export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  // Add item to cart or increment quantity if already exists
  addItem: (item) => {
    set((state) => {
      const existingItem = state.items.find(
        (i) => i.vendorId === item.vendorId && i.itemId === item.itemId
      );

      if (existingItem) {
        return {
          items: state.items.map((i) =>
            i.vendorId === item.vendorId && i.itemId === item.itemId
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }

      return {
        items: [...state.items, { ...item, quantity: 1 }],
      };
    });
  },

  // Remove item from cart
  removeItem: (vendorId, itemId) => {
    set((state) => ({
      items: state.items.filter(
        (i) => !(i.vendorId === vendorId && i.itemId === itemId)
      ),
    }));
  },

  // Update quantity of an item
  updateQuantity: (vendorId, itemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(vendorId, itemId);
      return;
    }

    set((state) => ({
      items: state.items.map((i) =>
        i.vendorId === vendorId && i.itemId === itemId
          ? { ...i, quantity }
          : i
      ),
    }));
  },

  // Clear all items from cart
  clearCart: () => {
    set({ items: [] });
  },

  // Calculate total price
  getTotal: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  // Get total item count
  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },

  // Get items for a specific vendor
  getVendorItems: (vendorId) => {
    return get().items.filter((item) => item.vendorId === vendorId);
  },
}));

