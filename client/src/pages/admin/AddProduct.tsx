import { useState, useRef } from "react";
import { useCreateProduct } from "@/hooks/use-products";
import { useUploadImage } from "@/hooks/use-upload";
import { UploadCloud, Image as ImageIcon, CheckCircle2, Zap, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Clothing");
  const [colors, setColors] = useState("");
  const [sizes, setSizes] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isBulkGenerating, setIsBulkGenerating] = useState(false);
  
  const createProduct = useCreateProduct();
  const uploadImage = useUploadImage();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleBulkGenerate = async () => {
    setIsBulkGenerating(true);
    try {
      for (let i = 1; i <= 50; i++) {
        const pName = `Product_${i}`;
        const pPrice = 500 + i * 15;
        const imageUrl = `https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop&q=80&sig=${i}`;
        
        await createProduct.mutateAsync({
          name: pName,
          price: pPrice,
          description: `High quality ${pName} from our advanced collection.`,
          category: "Clothing",
          colors: "Red, Blue, Black",
          sizes: "S, M, L, XL",
          stockStatus: "In Stock",
          similarProducts: `Product_${i + 1}, Product_${i + 2}`,
          imageUrl
        });
      }
      toast({ title: "Success!", description: "50 products generated successfully." });
      setLocation("/admin");
    } catch (error: any) {
      toast({ title: "Error", description: "Bulk generation failed", variant: "destructive" });
    } finally {
      setIsBulkGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !description || !imageFile) {
      toast({ title: "Validation Error", description: "Please fill all fields and upload an image", variant: "destructive" });
      return;
    }

    try {
      const { url: imageUrl } = await uploadImage.mutateAsync(imageFile);
      await createProduct.mutateAsync({
        name,
        price: Number(price),
        description,
        category,
        colors,
        sizes,
        stockStatus: "In Stock",
        imageUrl
      });

      toast({ title: "Success!", description: "Product created successfully." });
      setLocation("/admin");
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Failed to create product", variant: "destructive" });
    }
  };

  const isSubmitting = uploadImage.isPending || createProduct.isPending;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900">Advanced Product Entry</h1>
          <p className="text-slate-500 mt-1">Single entry or automated bulk generation</p>
        </div>
        <button
          onClick={handleBulkGenerate}
          disabled={isBulkGenerating || isSubmitting}
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all disabled:opacity-50"
        >
          {isBulkGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5 text-amber-400" />}
          Generate 50 Bulk Products
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Product Name</label>
                <input
                  type="text" required value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                  placeholder="e.g. Silk Saree"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Price (₹)</label>
                  <input
                    type="number" required min="0" value={price} onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                    placeholder="1500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                  <input
                    type="text" required value={category} onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Colours</label>
                  <input
                    type="text" value={colors} onChange={(e) => setColors(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                    placeholder="Red, Blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Sizes</label>
                  <input
                    type="text" value={sizes} onChange={(e) => setSizes(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary transition-all"
                    placeholder="S, M, L"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea
                  required rows={3} value={description} onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary transition-all resize-none"
                  placeholder="Product details..."
                />
              </div>
            </div>

            <div className="space-y-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">Product Image</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden ${
                  imagePreview ? "border-primary bg-primary/5" : "border-slate-300 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-6">
                    <ImageIcon className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="font-medium text-slate-600">Click to upload product photo</p>
                  </div>
                )}
                <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              type="submit" disabled={isSubmitting || isBulkGenerating}
              className="flex items-center gap-2 px-10 py-4 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all disabled:opacity-50"
            >
              {isSubmitting ? "Processing..." : <><CheckCircle2 className="w-5 h-5" /> Generate Single Product QR</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
