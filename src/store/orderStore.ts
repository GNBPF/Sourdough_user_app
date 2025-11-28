import { create } from "zustand";
import { CartItem } from "./cartStore";

export interface Order {
  id: string;
  vendorId: string;
  vendorName: string;
  vendorType: "street" | "restaurant" | "theatre";
  items: CartItem[];
  total: number;
  tokenColor?: string; // For street vendors
  tokenName?: string; // For street vendors
  status: "pending" | "confirmed" | "preparing" | "ready" | "completed";
  createdAt: number;
  orderNumber: number;
}

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  orderCounter: number;
  createOrder: (order: Omit<Order, "id" | "createdAt" | "orderNumber">) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  setCurrentOrder: (order: Order | null) => void;
}

/**
 * Zustand store for managing orders
 * Handles order creation and status updates
 */
export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  currentOrder: null,
  orderCounter: 1,

  // Create a new order
  createOrder: (orderData) => {
    const order: Order = {
      ...orderData,
      id: `order_${Date.now()}`,
      createdAt: Date.now(),
      orderNumber: get().orderCounter,
    };

    // For street vendors, determine token color from items
    if (order.vendorType === "street" && order.items.length > 0) {
      const firstItem = order.items[0];
      order.tokenColor = firstItem.color;
      order.tokenName = firstItem.itemName;
    }

    set((state) => ({
      orders: [order, ...state.orders],
      currentOrder: order,
      orderCounter: state.orderCounter + 1,
    }));
  },

  // Update order status
  updateOrderStatus: (orderId, status) => {
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      ),
      currentOrder:
        state.currentOrder?.id === orderId
          ? { ...state.currentOrder, status }
          : state.currentOrder,
    }));
  },

  // Set current order
  setCurrentOrder: (order) => {
    set({ currentOrder: order });
  },
}));

