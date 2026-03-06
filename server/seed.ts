import { db } from "./db";
import { products, users } from "@shared/schema";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("Forcing admin reset...");
  
  // Delete existing admin to ensure fresh start
  await db.delete(users).where(eq(users.username, "admin"));
  
  // Insert definitive admin with simple password
  await db.insert(users).values({ username: "admin", password: "password123" });
  
  const existingProducts = await db.select().from(products);
  if (existingProducts.length === 0) {
    await db.insert(products).values([
      {
        name: "Silk Saree",
        price: 1500,
        description: "Traditional silk saree with intricate design.",
        category: "Clothing",
        colors: "Red, Gold",
        sizes: "Free Size",
        stockStatus: "In Stock",
        imageUrl: "https://images.unsplash.com/photo-1583391733958-65e2772371de?w=500&h=500&fit=crop"
      },
      {
        name: "Cotton Saree",
        price: 800,
        description: "Comfortable and light daily wear saree.",
        category: "Clothing",
        colors: "Blue, White",
        sizes: "Free Size",
        stockStatus: "In Stock",
        imageUrl: "https://images.unsplash.com/photo-1610189013532-8ba34f9a0c79?w=500&h=500&fit=crop"
      }
    ]);
  }
  
  console.log("Admin account is READY.");
  console.log("Username: admin");
  console.log("Password: password123");
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});