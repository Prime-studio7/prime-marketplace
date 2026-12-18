// Seed script for Fenix Studios Marketplace
// Run with: node prisma/seed.js

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "esx" },
      update: {},
      create: { name: "ESX", slug: "esx", color: "#ef4444", sortOrder: 1 },
    }),
    prisma.category.upsert({
      where: { slug: "qbcore" },
      update: {},
      create: { name: "QB-Core", slug: "qbcore", color: "#3b82f6", sortOrder: 2 },
    }),
    prisma.category.upsert({
      where: { slug: "qbox" },
      update: {},
      create: { name: "QBox", slug: "qbox", color: "#8b5cf6", sortOrder: 3 },
    }),
    prisma.category.upsert({
      where: { slug: "standalone" },
      update: {},
      create: { name: "Standalone", slug: "standalone", color: "#10b981", sortOrder: 4 },
    }),
    prisma.category.upsert({
      where: { slug: "mlo" },
      update: {},
      create: { name: "MLO", slug: "mlo", color: "#f59e0b", sortOrder: 5 },
    }),
  ]);

  console.log(`✅ Created ${categories.length} categories`);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@fenixstudios.example" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@fenixstudios.example",
      passwordHash: "$2b$12$LQv3c1yqBWlHxEg05YkO3.OvK8K7Wx6LlK6Jk5LlK6Jk5LlK6Jk", // placeholder
      role: "ADMIN",
    },
  });

  console.log(`✅ Created admin user: ${admin.email}`);

  // Create sample products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: "Premium Police MDT System",
        slug: "premium-police-mdt",
        description:
          "A complete police MDT (Mobile Data Terminal) system for FiveM with CAD integration, unit management, BOLOs, and more. Fully configurable and optimized for performance.",
        shortDescription: "Complete police MDT with CAD integration.",
        price: 29.99,
        comparePrice: 49.99,
        categoryId: categories[0].id,
        isESX: true,
        frameworks: "ESX",
        images: JSON.stringify([]),
        fileSize: "2.4 MB",
        version: "2.1.0",
        stock: -1,
        isDigital: true,
        isFeatured: true,
        isTopSeller: true,
        isActive: true,
        rating: 4.9,
        reviewCount: 128,
      },
    }),
    prisma.product.create({
      data: {
        name: "Modern City MLO Pack",
        slug: "modern-city-mlo-pack",
        description:
          "A collection of high-quality MLO (Map Loader Object) interiors for your FiveM city server. Includes police station, hospital, city hall, and more.",
        shortDescription: "High-quality MLO interiors.",
        price: 49.99,
        comparePrice: 79.99,
        categoryId: categories[4].id,
        isStandalone: true,
        frameworks: "Standalone",
        images: JSON.stringify([]),
        fileSize: "15.2 MB",
        version: "1.0.0",
        stock: -1,
        isDigital: true,
        isFeatured: true,
        isTopSeller: true,
        isActive: true,
        rating: 4.8,
        reviewCount: 94,
      },
    }),
    prisma.product.create({
      data: {
        name: "Advanced Vehicle Shop",
        slug: "advanced-vehicle-shop",
        description:
          "Fully featured vehicle dealership system with financing options, test drives, trade-ins, and employee management.",
        shortDescription: "Vehicle dealership with financing.",
        price: 39.99,
        categoryId: categories[1].id,
        isQBCore: true,
        frameworks: "QB-Core",
        images: JSON.stringify([]),
        fileSize: "3.1 MB",
        version: "1.5.2",
        stock: -1,
        isDigital: true,
        isFeatured: false,
        isTopSeller: false,
        isActive: true,
        rating: 4.7,
        reviewCount: 67,
      },
    }),
    prisma.product.create({
      data: {
        name: "Realistic HUD & Status",
        slug: "realistic-hud-status",
        description:
          "A clean, modern, and performant HUD for FiveM servers. Includes health, armor, stress, hunger, thirst, and voice indicators.",
        shortDescription: "Clean, modern HUD for FiveM servers.",
        price: 19.99,
        comparePrice: 29.99,
        categoryId: categories[3].id,
        isStandalone: true,
        frameworks: "Standalone",
        images: JSON.stringify([]),
        fileSize: "1.8 MB",
        version: "3.0.1",
        stock: -1,
        isDigital: true,
        isFeatured: false,
        isTopSeller: true,
        isActive: true,
        rating: 4.9,
        reviewCount: 203,
      },
    }),
  ]);

  console.log(`✅ Created ${products.length} products`);

  console.log("🎉 Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
