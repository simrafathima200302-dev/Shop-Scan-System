import { db } from "./db";
import { products, users } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");
  
  const existingUsers = await db.select().from(users);
  if (existingUsers.length === 0) {
    await db.insert(users).values({ username: "admin", password: "password" });
  }
  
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
  
  console.log("Database seeded successfully.");
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});