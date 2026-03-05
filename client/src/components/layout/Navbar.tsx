import { Link, useLocation } from "wouter";
import { ShoppingCart, QrCode, Store } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const [location] = useLocation();
  const { items, isOnline } = useCart();
  
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  // Don't show public navbar on admin routes
  if (location.startsWith("/admin")) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
            <Store className="w-6 h-6" />
            <span className="font-display font-bold text-lg hidden sm:block">QR Shop</span>
          </Link>
          
          <div className="flex items-center gap-4">
            {!isOnline && (
              <span className="flex items-center gap-1 text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                Offline Mode
              </span>
            )}
            
            <Link href="/scanner" className="p-2 text-foreground/70 hover:text-primary transition-colors hover:bg-primary/5 rounded-full">
              <QrCode className="w-6 h-6" />
            </Link>
            
            <Link href="/cart" className="p-2 text-foreground/70 hover:text-primary transition-colors hover:bg-primary/5 rounded-full relative">
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
