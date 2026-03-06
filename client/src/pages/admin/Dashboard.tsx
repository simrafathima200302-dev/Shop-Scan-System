import { useProducts } from "@/hooks/use-products";
import { useOrders } from "@/hooks/use-orders";
import { QRCodeSVG } from "qrcode.react";
import { Download, Package, ShoppingBag, Tag, Loader2, RefreshCcw } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const { data: products, isLoading: isLoadingProducts } = useProducts();
  const { data: orders, isLoading: isLoadingOrders, refetch } = useOrders();
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('orders');

  const handleDownloadQR = (product: any) => {
    const svg = document.getElementById(`qr-${product.id}`);
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.onload = () => {
        canvas.width = 300;
        canvas.height = 400;
        if(ctx) {
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 25, 25, 250, 250);
            
            ctx.fillStyle = "black";
            ctx.font = "bold 20px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(product.name, canvas.width/2, 310);
            
            ctx.font = "bold 24px sans-serif";
            ctx.fillStyle = "#2563eb"; // primary color
            ctx.fillText(`₹${product.price}`, canvas.width/2, 345);
            
            ctx.font = "14px sans-serif";
            ctx.fillStyle = "#64748b";
            ctx.fillText(product.category, canvas.width/2, 375);
        }
        const pngFile = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.download = `QR_${product.name.replace(/\s+/g, "_")}.png`;
        downloadLink.href = `${pngFile}`;
        downloadLink.click();
      };
      img.src = "data:image/svg+xml;base64," + btoa(svgData);
    }
  };

  const revenue = orders?.reduce((sum, order) => sum + order.totalPrice, 0) || 0;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your store performance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-primary/10 text-primary rounded-xl">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total Orders</p>
            <p className="text-2xl font-bold">{orders?.length || 0}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-emerald-100 text-emerald-600 rounded-xl">
            <Tag className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Revenue</p>
            <p className="text-2xl font-bold">₹{revenue}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-blue-100 text-blue-600 rounded-xl">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Products</p>
            <p className="text-2xl font-bold">{products?.length || 0}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex border-b border-slate-100 p-4 gap-4 items-center justify-between">
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${activeTab === 'orders' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Recent Orders
            </button>
            <button 
              onClick={() => setActiveTab('products')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${activeTab === 'products' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Products & QR Codes
            </button>
          </div>
          {activeTab === 'orders' && (
            <button onClick={() => refetch()} className="p-2 text-slate-400 hover:text-primary transition-colors bg-slate-50 rounded-lg">
              <RefreshCcw className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="p-0">
          {activeTab === 'orders' && (
            isLoadingOrders ? (
              <div className="p-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
            ) : orders?.length === 0 ? (
              <div className="p-12 text-center text-slate-500">No orders placed yet.</div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Phone</th>
                    <th className="px-6 py-4">Items</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders?.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-500">#{order.id}</td>
                      <td className="px-6 py-4 font-medium">{order.customerName}</td>
                      <td className="px-6 py-4 text-slate-600">{order.phone}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          {order.items.map((i, idx) => (
                            <span key={idx} className="bg-slate-100 px-2 py-1 rounded text-xs inline-block max-w-fit">
                              {i.quantity}x {i.name}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold">₹{order.totalPrice}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          )}

          {activeTab === 'products' && (
            isLoadingProducts ? (
              <div className="p-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
            ) : products?.length === 0 ? (
              <div className="p-12 text-center text-slate-500">No products added yet.</div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Product</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">QR Code</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products?.map(product => {
                    const productUrl = `${window.location.origin}/product/${product.id}`;
                    return (
                      <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">{product.name}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{product.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-700">₹{product.price}</td>
                        <td className="px-6 py-4">
                          <div className="bg-white p-2 rounded border border-slate-200 inline-block">
                            <QRCodeSVG 
                              id={`qr-${product.id}`}
                              value={JSON.stringify({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                category: product.category,
                                colors: product.colors,
                                sizes: product.sizes,
                                stockStatus: product.stockStatus
                              })} 
                              size={64}
                            />
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => handleDownloadQR(product)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors font-medium text-xs"
                          >
                            <Download className="w-4 h-4" />
                            Download QR
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )
          )}
        </div>
      </div>
    </div>
  );
}
