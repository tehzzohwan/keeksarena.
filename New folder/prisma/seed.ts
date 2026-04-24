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
  // Create admin user
  const adminPassword = await hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@dropship.com" },
    update: {},
    create: {
      email: "admin@dropship.com",
      name: "Admin User",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Create sample products
  const products = [
    {
      name: "Wireless Noise-Cancelling Headphones",
      slug: "wireless-noise-cancelling-headphones",
      description:
        "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Perfect for travel, work, and everyday listening.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
      ]),
      category: "Electronics",
      supplierName: "TechSource Global",
      supplierPrice: 4500, // $45.00
      commissionType: "PERCENTAGE",
      commissionValue: 67, // 67% markup
      retailPrice: 0, // calculated below
    },
    {
      name: "Minimalist Leather Wallet",
      slug: "minimalist-leather-wallet",
      description:
        "Slim genuine leather bifold wallet with RFID blocking. Fits up to 8 cards plus cash. Available in black and brown.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1627123424574-724758594913?w=600",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
      ]),
      category: "Accessories",
      supplierName: "LeatherCraft Co",
      supplierPrice: 800, // $8.00
      commissionType: "PERCENTAGE",
      commissionValue: 275, // 275% markup
      retailPrice: 0,
    },
    {
      name: "Stainless Steel Water Bottle",
      slug: "stainless-steel-water-bottle",
      description:
        "Double-wall vacuum insulated bottle keeps drinks cold 24hrs, hot 12hrs. BPA-free, leak-proof lid. 32oz capacity.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
        "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600",
      ]),
      category: "Home & Kitchen",
      supplierName: "EcoWare Suppliers",
      supplierPrice: 700,
      commissionType: "FIXED",
      commissionValue: 1800, // +$18 fixed
      retailPrice: 0,
    },
    {
      name: "Portable Bluetooth Speaker",
      slug: "portable-bluetooth-speaker",
      description:
        "360° surround sound, IPX7 waterproof, 20-hour playtime. Connect two speakers for stereo sound. Great for outdoor adventures.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600",
      ]),
      category: "Electronics",
      supplierName: "TechSource Global",
      supplierPrice: 2200,
      commissionType: "PERCENTAGE",
      commissionValue: 82,
      retailPrice: 0,
    },
    {
      name: "Yoga Mat Premium",
      slug: "yoga-mat-premium",
      description:
        "Extra-thick 6mm non-slip yoga mat with alignment lines. Eco-friendly TPE material, includes carrying strap.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1601925228869-61f884ea1c4f?w=600",
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600",
      ]),
      category: "Sports & Fitness",
      supplierName: "FitLife Wholesale",
      supplierPrice: 1200,
      commissionType: "PERCENTAGE",
      commissionValue: 133,
      retailPrice: 0,
    },
    {
      name: "Smart LED Desk Lamp",
      slug: "smart-led-desk-lamp",
      description:
        "Touch control with 5 color modes and 10 brightness levels. USB-C charging port built-in. Eye-care technology reduces blue light.",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        "https://images.unsplash.com/photo-1534281368892-25fef258e7c4?w=600",
      ]),
      category: "Home & Kitchen",
      supplierName: "SmartHome Distributors",
      supplierPrice: 1800,
      commissionType: "PERCENTAGE",
      commissionValue: 56,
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

  console.log("✅ Seed complete. Admin: admin@dropship.com / admin123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
