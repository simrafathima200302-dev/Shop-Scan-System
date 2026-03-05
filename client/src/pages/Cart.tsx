import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useCart } from "@/context/CartContext";
import { Trash2, ShoppingBag, WifiOff, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Cart() {
  const { items, cartTotal, updateQuantity, removeFromCart, placeOrder, isOnline } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex flex-col items-center px-4">
        <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-display font-bold text-foreground mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-sm">
          Scan a product QR code to add items to your cart and begin shopping.
        </p>
        <Link href="/scanner" className="px-8 py-3 bg-primary text-white rounded-full font-semibold shadow-md">
          Start Scanning
        </Link>
      </div>
    );
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      toast({ title: "Validation Error", description: "Please enter your name and phone number.", variant: "destructive" });
      return;
    }
    
    setIsSubmitting(true);
    const success = await placeOrder(customerName, phone);
    setIsSubmitting(false);
    
    if (success) {
      toast({ title: "Order Placed!", description: "Thank you for shopping with us." });
      setLocation("/");
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-display font-bold mb-8">Your Cart</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.productId} className="flex gap-4 p-4 bg-card rounded-2xl border border-border shadow-sm">
                <div className="w-24 h-24 bg-slate-100 rounded-xl overflow-hidden shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                      <p className="text-primary font-bold mt-1">₹{item.price}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.productId)}
                      className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center bg-secondary rounded-lg overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white text-foreground transition-colors font-bold"
                      >-</button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white text-foreground transition-colors font-bold"
                      >+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-card rounded-3xl p-6 border border-border shadow-lg sticky top-24">
              <h2 className="text-xl font-bold mb-4">Checkout Details</h2>
              
              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-foreground mt-4 pt-2">
                  <span>Total</span>
                  <span className="text-primary">₹{cartTotal}</span>
                </div>
              </div>

              {!isOnline && (
                <div className="mb-6 p-4 bg-amber-50 rounded-xl border border-amber-200 text-amber-800 text-sm flex gap-3 items-start">
                  <WifiOff className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>You are currently offline. You can still checkout—your order will be saved and automatically processed when you reconnect.</p>
                </div>
              )}

              <form onSubmit={handleCheckout} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                    placeholder="+91 9876543210"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background rounded-xl font-bold text-lg hover:bg-foreground/90 transition-all mt-6 disabled:opacity-50"
                >
                  {isSubmitting ? "Processing..." : "Confirm Order"}
                  {!isSubmitting && <ArrowRight className="w-5 h-5" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
