import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

function calcRetailPrice(
  supplierPrice: number,
  commissionType: string,
  commissionValue: number
): number {
  if (commissionType === "PERCENTAGE") {
    return Math.round(supplierPrice * (1 + commissionValue / 100));
  }
  return supplierPrice + commissionValue;
}

async function main() {
  // Admin user
  const adminPassword = await hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@keeksrena.com" },
    update: {},
    create: {
      email: "admin@keeksrena.com",
      name: "keeksrena Admin",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  const products = [
    {
      name: "Classic White Sneakers",
      slug: "classic-white-sneakers",
      description: "Timeless clean white leather sneakers with cushioned sole. Versatile enough for casual and smart-casual outfits. Available in full and half sizes.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600",
      ]),
      category: "Sneakers",
      supplierName: "SoleSource Co",
      supplierPrice: 3200,
      commissionType: "PERCENTAGE",
      commissionValue: 75,
      retailPrice: 0,
    },
    {
      name: "Air Foam Running Shoes",
      slug: "air-foam-running-shoes",
      description: "Lightweight breathable mesh upper with air-foam midsole for maximum energy return. Designed for everyday runners and gym goers.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600",
        "https://images.unsplash.com/photo-1608231387042-66d1773d3028?w=600",
      ]),
      category: "Running",
      supplierName: "FastFoot Wholesale",
      supplierPrice: 4500,
      commissionType: "PERCENTAGE",
      commissionValue: 67,
      retailPrice: 0,
    },
    {
      name: "Suede Chelsea Boots",
      slug: "suede-chelsea-boots",
      description: "Premium suede Chelsea boots with elastic side panels and stacked heel. A wardrobe staple that pairs with jeans or trousers effortlessly.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600",
        "https://images.unsplash.com/photo-1542295669297-4d352b042bca?w=600",
      ]),
      category: "Boots",
      supplierName: "Heritage Footwear",
      supplierPrice: 5500,
      commissionType: "PERCENTAGE",
      commissionValue: 82,
      retailPrice: 0,
    },
    {
      name: "Leather Oxford Dress Shoes",
      slug: "leather-oxford-dress-shoes",
      description: "Full-grain leather Oxford shoes with brogue detailing and leather sole. Handcrafted for the modern professional. Includes shoe bag.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600",
        "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600",
      ]),
      category: "Formal",
      supplierName: "Heritage Footwear",
      supplierPrice: 68000,
      commissionType: "PERCENTAGE",
      commissionValue: 76,
      retailPrice: 0,
    },
    {
      name: "High-Top Basketball Sneakers",
      slug: "high-top-basketball-sneakers",
      description: "Court-ready high-top sneakers with ankle support strap, grippy rubber outsole and responsive foam cushioning. Available in bold colourways.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?w=600",
        "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
      ]),
      category: "Sneakers",
      supplierName: "CourtKing Supplies",
      supplierPrice: 5200,
      commissionType: "PERCENTAGE",
      commissionValue: 73,
      retailPrice: 0,
    },
    {
      name: "Platform Loafers",
      slug: "platform-loafers",
      description: "Chunky platform loafers in premium faux leather with gold hardware detail. Add instant height and edge to any outfit.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600",
        "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600",
      ]),
      category: "Loafers",
      supplierName: "Trend Step Ltd",
      supplierPrice: 3800,
      commissionType: "PERCENTAGE",
      commissionValue: 79,
      retailPrice: 0,
    },
    {
      name: "Slip-On Canvas Shoes",
      slug: "slip-on-canvas-shoes",
      description: "Easy slip-on canvas shoes with elastic gusset and padded insole. Lightweight and perfect for everyday wear. Machine washable.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600",
        "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=600",
      ]),
      category: "Casual",
      supplierName: "EasyWear Wholesale",
      supplierPrice: 1400,
      commissionType: "FIXED",
      commissionValue: 2100,
      retailPrice: 0,
    },
    {
      name: "Strappy Heeled Sandals",
      slug: "strappy-heeled-sandals",
      description: "Elegant strappy sandals with 3-inch block heel and adjustable ankle strap. Perfect for events, dinner dates and summer outings.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600",
        "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600",
      ]),
      category: "Heels",
      supplierName: "GlamStep Distributors",
      supplierPrice: 3000,
      commissionType: "PERCENTAGE",
      commissionValue: 100,
      retailPrice: 0,
    },
    {
      name: "Waterproof Hiking Boots",
      slug: "waterproof-hiking-boots",
      description: "Rugged waterproof hiking boots with Gore-Tex lining, Vibram outsole and ankle support. Built for trails, rain and everything in between.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1520219306100-ec4afab35b4f?w=600",
        "https://images.unsplash.com/photo-1573408301185-9519f94816ae?w=600",
      ]),
      category: "Boots",
      supplierName: "TrailBlaze Supplies",
      supplierPrice: 7200,
      commissionType: "PERCENTAGE",
      commissionValue: 61,
      retailPrice: 0,
    },
    {
      name: "Leather Flip Flops",
      slug: "leather-flip-flops",
      description: "Genuine leather flip flops with contoured footbed and non-slip rubber sole. Molds to your foot over time for a custom fit.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
      ]),
      category: "Sandals",
      supplierName: "SoleSource Co",
      supplierPrice: 1800,
      commissionType: "FIXED",
      commissionValue: 2700,
      retailPrice: 0,
    },
    {
      name: "Retro Chunky Trainers",
      slug: "retro-chunky-trainers",
      description: "Bold retro-inspired chunky trainers with multi-layer sole, suede and mesh panelling. The statement shoe your wardrobe needs.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1584735175315-9d5df23be2b1?w=600",
        "https://images.unsplash.com/photo-1556906781-9a412961a28c?w=600",
      ]),
      category: "Sneakers",
      supplierName: "Trend Step Ltd",
      supplierPrice: 4800,
      commissionType: "PERCENTAGE",
      commissionValue: 88,
      retailPrice: 0,
    },
    {
      name: "Pointed Toe Court Heels",
      slug: "pointed-toe-court-heels",
      description: "Classic pointed-toe court heels in vegan leather. Slim stiletto heel with cushioned insole. Office to evening in one step.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?w=600",
        "https://images.unsplash.com/photo-1561861422-a549073e547a?w=600",
      ]),
      category: "Heels",
      supplierName: "GlamStep Distributors",
      supplierPrice: 3500,
      commissionType: "PERCENTAGE",
      commissionValue: 86,
      retailPrice: 0,
    },
  ];

  for (const product of products) {
    const retailPrice = calcRetailPrice(
      product.supplierPrice,
      product.commissionType,
      product.commissionValue
    );
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: { ...product, retailPrice },
    });
  }

  console.log("✅ Seed complete. Admin: admin@keeksrena.com / admin123");
  console.log(`✅ ${products.length} shoe products seeded`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
