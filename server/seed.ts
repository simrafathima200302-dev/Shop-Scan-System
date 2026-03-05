import { db } from "./db";
import { products, users } from "@shared/schema";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("Resetting admin user...");
  
  // Delete existing admin to ensure fresh start
  await db.delete(users).where(eq(users.username, "admin"));
  
  // Insert definitive admin
  await db.insert(users).values({ username: "admin", password: "password123" });
  
  const existingProducts = await db.select().from(products);
  if (existingProducts.length === 0) {
    await db.insert(products).values([
      {
        name: "Silk Saree",
        price: 1500,
        description: "Traditional silk saree with intricate design.",
        imageUrl: "https://images.unsplash.com/photo-1583391733958-65e2772371de?w=500&h=500&fit=crop"
      },
      {
        name: "Cotton Saree",
        price: 800,
        description: "Comfortable and light daily wear saree.",
        imageUrl: "https://images.unsplash.com/photo-1610189013532-8ba34f9a0c79?w=500&h=500&fit=crop"
      }
    ]);
  }
  
  console.log("Admin user 'admin' with password 'password123' is now ready.");
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});