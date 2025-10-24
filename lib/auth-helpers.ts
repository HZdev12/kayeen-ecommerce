import { redirect } from "next/navigation";

// Temporary auth helper - replace with proper NextAuth v5 implementation
export async function getCurrentUser() {
  // For now, return null to allow development
  // TODO: Implement proper NextAuth v5 auth
  return null;
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}

export async function requireAdmin() {
  const user = await requireAuth();
  if (user.role !== "SUPER_ADMIN" && user.role !== "ADMIN") {
    redirect("/admin/login");
  }
  return user;
}
