import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function createAdmin() {
  const email = "admin@kayeen.ma";
  const password = "admin123"; // Change this in production!
  const name = "Administrateur";

  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create or update admin user
    const adminUser = await prisma.adminUser.upsert({
      where: { email },
      update: {
        password: hashedPassword,
        isActive: true,
      },
      create: {
        email,
        name,
        password: hashedPassword,
        role: "SUPER_ADMIN",
        isActive: true,
      },
    });

    console.log("✅ Admin user created/updated successfully!");
    console.log(`📧 Email: ${adminUser.email}`);
    console.log(`🔑 Password: ${password}`);
    console.log(`👤 Role: ${adminUser.role}`);
    console.log("\n🚀 You can now login at: http://localhost:3000/admin/login");

  } catch (error) {
    console.error("❌ Error creating admin user:", error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
