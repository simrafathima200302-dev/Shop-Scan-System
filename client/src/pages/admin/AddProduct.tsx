import { useState, useRef } from "react";
import { useCreateProduct } from "@/hooks/use-products";
import { useUploadImage } from "@/hooks/use-upload";
import { UploadCloud, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !description || !imageFile) {
      toast({ title: "Validation Error", description: "Please fill all fields and upload an image", variant: "destructive" });
      return;
    }

    try {
      // 1. Upload image first
      const { url: imageUrl } = await uploadImage.mutateAsync(imageFile);
      
      // 2. Create product with the returned URL
      await createProduct.mutateAsync({
        name,
        price: Number(price),
        description,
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
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-slate-900">Add New Product</h1>
        <p className="text-slate-500 mt-1">Create a product and generate its QR code</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Product Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                  placeholder="e.g. Traditional Silk Saree"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Price (₹)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                  placeholder="1500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                  placeholder="Product details..."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Product Image</label>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl h-72 flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden ${
                  imagePreview 
                    ? "border-primary bg-primary/5" 
                    : "border-slate-300 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                {imagePreview ? (
                  <>
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-white font-medium flex items-center gap-2">
                        <UploadCloud className="w-5 h-5" /> Change Image
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-400">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                    <p className="font-medium text-slate-700">Click to upload image</p>
                    <p className="text-sm text-slate-500 mt-1">JPEG, PNG, WEBP</p>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden" 
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-8 py-3.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:transform-none"
            >
              {isSubmitting ? (
                <>Uploading & Saving...</>
              ) : (
                <><CheckCircle2 className="w-5 h-5" /> Create Product</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
