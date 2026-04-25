import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

function calcRetailPrice(supplierPrice: number, commissionType: string, commissionValue: number): number {
  if (commissionType === "PERCENTAGE") return Math.round(supplierPrice * (1 + commissionValue / 100));
  return supplierPrice + commissionValue;
}

async function main() {
  const adminPassword = await hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@keeksarena.com" },
    update: {},
    create: { email: "admin@keeksarena.com", name: "keeksarena Admin", password: adminPassword, role: "ADMIN" },
  });

  // Prices in kobo (Naira × 100)
  const products = [
    {
      name: "Nike Air Force 1 Low White",
      slug: "nike-air-force-1-low-white",
      description: "The iconic Air Force 1 in clean all-white leather. Timeless, versatile, and always fresh.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"]),
      category: "Sneakers", subcategory: "Nike",
      supplierName: "SoleSource Co", supplierPrice: 2500000, commissionType: "PERCENTAGE", commissionValue: 60,
    },
    {
      name: "Adidas Stan Smith Green",
      slug: "adidas-stan-smith-green",
      description: "The original tennis shoe turned streetwear legend. Leather upper with signature green heel tab.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600"]),
      category: "Sneakers", subcategory: "Adidas",
      supplierName: "SoleSource Co", supplierPrice: 2200000, commissionType: "PERCENTAGE", commissionValue: 64,
    },
    {
      name: "New Balance 550 Cream",
      slug: "new-balance-550-cream",
      description: "Retro basketball silhouette with premium leather panels. The It sneaker of the season.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1608231387042-66d1773d3028?w=600"]),
      category: "Sneakers", subcategory: "New Balance",
      supplierName: "FastFoot Wholesale", supplierPrice: 2800000, commissionType: "PERCENTAGE", commissionValue: 57,
    },
    {
      name: "Jordan 1 Retro High OG",
      slug: "jordan-1-retro-high-og",
      description: "The shoe that changed sneaker culture forever. High-top leather with iconic wing logo and Air cushioning.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600"]),
      category: "Sneakers", subcategory: "Jordan",
      supplierName: "CourtKing Supplies", supplierPrice: 4500000, commissionType: "PERCENTAGE", commissionValue: 56,
    },
    {
      name: "Timberland 6-Inch Premium Boot",
      slug: "timberland-6-inch-premium-boot",
      description: "The original yellow boot. Waterproof full-grain leather with rustproof hardware and lug sole.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600"]),
      category: "Boots", subcategory: "Timberland",
      supplierName: "Heritage Footwear", supplierPrice: 4200000, commissionType: "PERCENTAGE", commissionValue: 62,
    },
    {
      name: "Dr. Martens 1460 Black",
      slug: "dr-martens-1460-black",
      description: "The classic 8-eye boot in smooth black leather. Air-cushioned sole with signature yellow welt stitching.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1542295669297-4d352b042bca?w=600"]),
      category: "Boots", subcategory: "Dr. Martens",
      supplierName: "Heritage Footwear", supplierPrice: 3800000, commissionType: "PERCENTAGE", commissionValue: 68,
    },
    {
      name: "Gucci Horsebit Loafer",
      slug: "gucci-horsebit-loafer",
      description: "The icon of Italian craftsmanship. Full-grain leather with the signature golden horsebit hardware.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600"]),
      category: "Loafers", subcategory: "Gucci",
      supplierName: "Trend Step Ltd", supplierPrice: 12000000, commissionType: "PERCENTAGE", commissionValue: 58,
    },
    {
      name: "Birkenstock Arizona Sandals",
      slug: "birkenstock-arizona-sandals",
      description: "The world's most comfortable sandal. Contoured cork footbed moulds to your foot over time.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"]),
      category: "Sandals", subcategory: "Birkenstock",
      supplierName: "EasyWear Wholesale", supplierPrice: 1800000, commissionType: "PERCENTAGE", commissionValue: 78,
    },
    {
      name: "Puma Suede Classic Black",
      slug: "puma-suede-classic-black",
      description: "A street style legend since 1968. Suede upper with formstrip branding and rubber outsole.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1584735175315-9d5df23be2b1?w=600"]),
      category: "Sneakers", subcategory: "Puma",
      supplierName: "FastFoot Wholesale", supplierPrice: 2000000, commissionType: "PERCENTAGE", commissionValue: 70,
    },
    {
      name: "Vans Old Skool Checkerboard",
      slug: "vans-old-skool-checkerboard",
      description: "The skate shoe icon with signature side stripe. Canvas and suede upper with waffle outsole.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"]),
      category: "Casual", subcategory: "Vans",
      supplierName: "EasyWear Wholesale", supplierPrice: 1600000, commissionType: "PERCENTAGE", commissionValue: 75,
    },
    {
      name: "Christian Louboutin Red Sole Pump",
      slug: "christian-louboutin-red-sole-pump",
      description: "The iconic red sole. Pointed-toe stiletto in black patent leather — the ultimate power heel.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=600"]),
      category: "Heels", subcategory: "Louboutin",
      supplierName: "GlamStep Distributors", supplierPrice: 15000000, commissionType: "PERCENTAGE", commissionValue: 53,
    },
    {
      name: "Clarks Desert Boot Sand",
      slug: "clarks-desert-boot-sand",
      description: "The original desert boot. Soft nubuck leather with a crepe sole. Smart-casual perfection.",
      images: JSON.stringify(["https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600"]),
      category: "Formal", subcategory: "Clarks",
      supplierName: "Heritage Footwear", supplierPrice: 3000000, commissionType: "PERCENTAGE", commissionValue: 67,
    },
  ];

  for (const product of products) {
    const retailPrice = calcRetailPrice(product.supplierPrice, product.commissionType, product.commissionValue);
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: { ...product, retailPrice, salesCount: Math.floor(Math.random() * 200) },
    });
  }

  console.log("✅ Seed complete");
  console.log("Admin: admin@keeksarena.com / admin123");
  console.log(`${products.length} products seeded with Naira pricing`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
