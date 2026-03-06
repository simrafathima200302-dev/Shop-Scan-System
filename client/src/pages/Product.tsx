import { useParams, useLocation } from "wouter";
import { useProduct } from "@/hooks/use-products";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, ArrowLeft, Loader2, PackageX } from "lucide-react";
import { useState } from "react";

export default function Product() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const id = Number(params.id);
  
  const { data: product, isLoading, isError } = useProduct(id);
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="min-h-screen pt-16 flex flex-col items-center justify-center bg-background p-4 text-center">
        <PackageX className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
        <p className="text-muted-foreground mb-6">The product you scanned doesn't exist or has been removed.</p>
        <button onClick={() => setLocation("/scanner")} className="px-6 py-3 bg-primary text-white rounded-full font-medium">
          Scan Another Item
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: product.imageUrl
    });
    setLocation("/cart");
  };

  return (
    <div className="min-h-screen pt-16 bg-background pb-24">
      <div className="max-w-2xl mx-auto md:py-8 md:px-6">
        <div className="bg-card md:rounded-3xl overflow-hidden md:shadow-xl md:border border-border">
          {/* Header for mobile */}
          <div className="absolute top-4 left-4 z-10 md:hidden">
             <button onClick={() => window.history.back()} className="p-3 bg-black/40 text-white backdrop-blur-md rounded-full">
               <ArrowLeft className="w-5 h-5" />
             </button>
          </div>
          
          <div className="aspect-square bg-slate-100 relative">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-2">
              <h1 className="text-3xl font-display font-bold text-foreground">{product.name}</h1>
              <span className="text-2xl font-bold text-primary">₹{product.price}</span>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-600 uppercase tracking-wider">{product.category}</span>
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">{product.stockStatus}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {product.colors && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Colours</p>
                  <p className="text-sm font-medium">{product.colors}</p>
                </div>
              )}
              {product.sizes && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Sizes</p>
                  <p className="text-sm font-medium">{product.sizes}</p>
                </div>
              )}
            </div>
            
            <div className="prose prose-slate mb-8 max-w-none text-muted-foreground">
              <p className="leading-relaxed">{product.description}</p>
            </div>
            
            <div className="space-y-4 pt-6 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground">Quantity</span>
                <div className="flex items-center bg-secondary rounded-full overflow-hidden p-1">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white text-foreground transition-colors font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-semibold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white text-foreground transition-colors font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart — ₹{product.price * quantity}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
