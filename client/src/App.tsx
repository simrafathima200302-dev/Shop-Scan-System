import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import NotFound from "@/pages/not-found";

// Components
import { Navbar } from "@/components/layout/Navbar";
import { AdminSidebar } from "@/components/layout/AdminSidebar";

// Pages
import Home from "@/pages/Home";
import Scanner from "@/pages/Scanner";
import Product from "@/pages/Product";
import Cart from "@/pages/Cart";

// Admin Pages
import AdminLogin from "@/pages/admin/Login";
import Dashboard from "@/pages/admin/Dashboard";
import AddProduct from "@/pages/admin/AddProduct";

import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

// Protected Admin Layout
function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50 text-primary"><Loader2 className="w-10 h-10 animate-spin" /></div>;
  }
  
  if (!user) {
    return <AdminLogin />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

function Router() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Customer Navbar shown only on public routes */}
      {!isAdmin && <Navbar />}
      
      <div className={isAdmin ? "" : "flex-1"}>
        <Switch>
          <Route path="/" component={Home}/>
          <Route path="/scanner" component={Scanner}/>
          <Route path="/product/:id" component={Product}/>
          <Route path="/cart" component={Cart}/>
          
          {/* Admin Routes */}
          <Route path="/admin">
            <AdminLayout><Dashboard /></AdminLayout>
          </Route>
          <Route path="/admin/products/new">
            <AdminLayout><AddProduct /></AdminLayout>
          </Route>
          
          <Route component={NotFound} />
        </Switch>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Router />
          <Toaster />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
