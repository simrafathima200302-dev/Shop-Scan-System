import { Link } from "wouter";
import { ShoppingBag, QrCode, Smartphone, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-8">
            <ShoppingBag className="w-8 h-8 text-primary" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-display font-extrabold text-foreground mb-6 leading-tight">
            The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500">In-Store Shopping</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10">
            Scan products, add to cart, and checkout right from your phone. Even works offline seamlessly.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/scanner" 
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <QrCode className="w-5 h-5" />
              Open Scanner
            </Link>
            
            <Link 
              href="/admin" 
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white text-foreground rounded-full font-semibold border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              Store Admin
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-slate-100">
            <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
              <QrCode className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Scan & Go</h3>
            <p className="text-muted-foreground">Point your camera at any product QR code in the store to instantly view details and pricing.</p>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-slate-100">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Offline Support</h3>
            <p className="text-muted-foreground">Bad connection? No problem. Keep shopping and your cart will automatically sync when you're back online.</p>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-slate-100">
            <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center mb-6">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Mobile Optimized</h3>
            <p className="text-muted-foreground">A beautifully smooth, app-like experience right in your browser without needing to download anything.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
