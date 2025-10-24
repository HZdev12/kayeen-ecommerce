import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create default product
  const product = await prisma.product.upsert({
    where: { sku: "kayeen-pro-knee-brace" },
    update: {},
    create: {
      name: "Genouillère KAYEEN Pro",
      nameAr: "دعامة الركبة KAYEEN Pro",
      description: "Solution médicale complète pour soulager les douleurs du genou. Recommandée par les professionnels de santé pour l'arthrose, les entorses et la récupération post-opératoire.",
      descriptionAr: "حل طبي شامل لتخفيف آلام الركبة. موصى به من قبل المتخصصين في الرعاية الصحية لالتهاب المفاصل والالتواءات والتعافي بعد الجراحة.",
      price: 69,
      originalPrice: 78,
      sku: "kayeen-pro-knee-brace",
      stock: 100,
      lowStockThreshold: 10,
      isActive: true,
      images: JSON.stringify([
        "/images/design-mode/genouillère.webp",
        "/placeholder.jpg"
      ]),
      weight: 200,
      dimensions: "25x15x3 cm",
    }
  });

  // Create admin user (password: admin123)
  const adminUser = await prisma.adminUser.upsert({
    where: { email: "admin@kayeen.ma" },
    update: {},
    create: {
      email: "admin@kayeen.ma",
      name: "Administrateur",
      password: "$2a$10$rQZ8K9vQ8K9vQ8K9vQ8K9e", // This is a placeholder - use proper hashing
      role: "SUPER_ADMIN",
      isActive: true,
    }
  });

  // Create sample promo codes
  const promoCode1 = await prisma.promoCode.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: {
      code: "WELCOME10",
      description: "10% de réduction pour les nouveaux clients",
      descriptionAr: "خصم 10% للعملاء الجدد",
      type: "PERCENTAGE",
      value: 10,
      minOrderAmount: 50,
      maxUses: 100,
      isActive: true,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    }
  });

  const promoCode2 = await prisma.promoCode.upsert({
    where: { code: "SAVE20" },
    update: {},
    create: {
      code: "SAVE20",
      description: "20 DH de réduction sur commande de 100 DH ou plus",
      descriptionAr: "خصم 20 درهم على طلب 100 درهم أو أكثر",
      type: "FIXED_AMOUNT",
      value: 20,
      minOrderAmount: 100,
      maxUses: 50,
      isActive: true,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days
    }
  });

  console.log("Database seeded successfully!");
  console.log("Product:", product);
  console.log("Admin user:", adminUser);
  console.log("Promo codes:", { promoCode1, promoCode2 });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
