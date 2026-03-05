import React, { createContext, useContext, useState, useEffect } from "react";
import { useCreateOrder } from "@/hooks/use-orders";
import { useToast } from "@/hooks/use-toast";
import type { InsertOrder } from "@shared/schema";

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  isOnline: boolean;
  placeOrder: (customerName: string, phone: string) => Promise<boolean>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const createOrder = useCreateOrder();
  
  // State for Cart Items
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("cart_items");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // State for Network Status
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true);

  // Sync cart to local storage
  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(items));
  }, [items]);

  // Sync network status and process offline queue when coming back online
  useEffect(() => {
    const handleOnline = async () => {
      setIsOnline(true);
      toast({ title: "You are back online", description: "Syncing queued orders..." });
      
      try {
        const queuedOrdersStr = localStorage.getItem("offline_orders");
        if (queuedOrdersStr) {
          const queuedOrders: InsertOrder[] = JSON.parse(queuedOrdersStr);
          if (queuedOrders.length > 0) {
            let successCount = 0;
            for (const order of queuedOrders) {
              try {
                await createOrder.mutateAsync(order);
                successCount++;
              } catch (e) {
                console.error("Failed to sync an offline order", e);
              }
            }
            localStorage.removeItem("offline_orders");
            toast({ 
              title: "Sync Complete", 
              description: `Successfully synced ${successCount} offline orders.` 
            });
          }
        }
      } catch (e) {
        console.error("Error processing offline queue", e);
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast({ 
        title: "You are offline", 
        description: "Don't worry, you can still place orders. We'll sync them when you reconnect.",
        variant: "destructive"
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [createOrder, toast]);

  const addToCart = (newItem: CartItem) => {
    setItems(prev => {
      const existing = prev.find(i => i.productId === newItem.productId);
      if (existing) {
        return prev.map(i => 
          i.productId === newItem.productId 
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
    toast({ title: "Added to cart", description: `${newItem.name} has been added to your cart.` });
  };

  const removeFromCart = (productId: number) => {
    setItems(prev => prev.filter(i => i.productId !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems(prev => prev.map(i => i.productId === productId ? { ...i, quantity } : i));
  };

  const clearCart = () => setItems([]);

  const cartTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const placeOrder = async (customerName: string, phone: string): Promise<boolean> => {
    if (items.length === 0) return false;

    const orderData: InsertOrder = {
      customerName,
      phone,
      totalPrice: cartTotal,
      items: items.map(i => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        imageUrl: i.imageUrl
      }))
    };

    if (isOnline) {
      try {
        await createOrder.mutateAsync(orderData);
        clearCart();
        return true;
      } catch (error) {
        toast({ title: "Checkout Failed", description: "There was an error placing your order.", variant: "destructive" });
        return false;
      }
    } else {
      // Offline mode
      try {
        const queuedStr = localStorage.getItem("offline_orders");
        const queued: InsertOrder[] = queuedStr ? JSON.parse(queuedStr) : [];
        queued.push(orderData);
        localStorage.setItem("offline_orders", JSON.stringify(queued));
        
        clearCart();
        toast({ 
          title: "Order saved offline", 
          description: "Your order has been saved and will be processed when you reconnect." 
        });
        return true;
      } catch (e) {
        return false;
      }
    }
  };

  return (
    <CartContext.Provider value={{ 
      items, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, isOnline, placeOrder 
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
