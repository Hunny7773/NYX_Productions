import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminStudio } from "@/components/admin/admin-studio";
import { AdminLogin } from "@/components/admin/admin-login";
import { adminCookieName, isAdminConfigured, isAdminSessionValid } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Content Studio",
  description: "Prepare NYX Productions services, case studies and testimonials, and manage local content backups.",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const authenticated = isAdminSessionValid(cookieStore.get(adminCookieName)?.value);
  return authenticated ? <AdminStudio /> : <AdminLogin configured={isAdminConfigured()} />;
}
