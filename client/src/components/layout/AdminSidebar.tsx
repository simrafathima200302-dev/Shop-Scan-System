import { Link, useLocation } from "wouter";
import { LayoutDashboard, PackagePlus, LogOut, Package } from "lucide-react";
import { useLogout } from "@/hooks/use-auth";

export function AdminSidebar() {
  const [location] = useLocation();
  const logout = useLogout();

  const navItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/products/new", icon: PackagePlus, label: "Add Product" },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 min-h-screen flex flex-col shadow-2xl">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3 text-white hover:text-primary transition-colors">
          <Package className="w-8 h-8 text-primary" />
          <span className="font-display font-bold text-xl tracking-wide">Admin Panel</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? "bg-primary/20 text-primary font-semibold" 
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-slate-400"}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={() => logout.mutate()}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-colors text-slate-400"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
