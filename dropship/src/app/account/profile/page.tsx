import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyOrders } from "@/lib/actions/orders";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import LogoutButton from "@/components/ui/LogoutButton";
import {
  User, Package, ShoppingBag, ArrowRight,
  Mail, Calendar, Shield, ChevronRight
} from "lucide-react";

export const metadata = { title: "My Profile — keeksarena" };

export default async function ProfilePage() {
  const session = await auth();
  if (!session) redirect("/auth/login?callbackUrl=/account/profile");

  const orders = await getMyOrders();

  const totalSpent = orders.reduce((s, o) => s + o.totalRetail, 0);
  const deliveredCount = orders.filter((o) => o.status === "DELIVERED").length;
  const initials = (session.user.name ?? session.user.email ?? "U")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen" style={{ background: "var(--soft-cream)" }}>
        {/* Hero header */}
        <div style={{ background: "var(--forest-green)" }} className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full opacity-10 animate-float"
            style={{ background: "var(--warm-yellow)" }} />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-3xl flex items-center justify-center font-black text-3xl shrink-0 shadow-xl"
                style={{ background: "var(--warm-yellow)", color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
                {initials}
              </div>

              <div className="text-center sm:text-left">
                <h1 className="font-black text-3xl text-white mb-1"
                  style={{ fontFamily: "var(--font-display)" }}>
                  {session.user.name ?? "My Account"}
                </h1>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-green-200 text-sm mb-3">
                  <Mail size={14} />
                  <span>{session.user.email}</span>
                </div>
                {session.user.role === "ADMIN" && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: "var(--warm-yellow)", color: "var(--forest-green)" }}>
                    <Shield size={11} /> Admin
                  </span>
                )}
              </div>
            </div>
          </div>

          <svg viewBox="0 0 1440 40" xmlns="http://www.w3.org/2000/svg" className="w-full block"
            style={{ fill: "var(--soft-cream)" }}>
            <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Orders", value: orders.length, icon: ShoppingBag, color: "#DBEAFE", iconColor: "#1D4ED8" },
              { label: "Delivered", value: deliveredCount, icon: Package, color: "#DCFCE7", iconColor: "#15803D" },
              { label: "Total Spent", value: formatPrice(totalSpent), icon: User, color: "#FFF7ED", iconColor: "#C2410C" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm text-center card-lift">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
                  style={{ background: stat.color }}>
                  <stat.icon size={18} style={{ color: stat.iconColor }} />
                </div>
                <p className="font-black text-lg text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Account details */}
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50">
              <h2 className="font-black text-lg text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                Account Details
              </h2>
            </div>
            <div className="divide-y divide-gray-50">
              {[
                { label: "Full Name", value: session.user.name ?? "Not set", icon: User },
                { label: "Email Address", value: session.user.email, icon: Mail },
                {
                  label: "Member Since",
                  value: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
                  icon: Calendar,
                },
                { label: "Account Type", value: session.user.role === "ADMIN" ? "Administrator" : "Customer", icon: Shield },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-4 px-6 py-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--light-grey)" }}>
                    <row.icon size={16} className="text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 mb-0.5">{row.label}</p>
                    <p className="text-sm font-semibold text-gray-900 truncate"
                      style={{ fontFamily: "var(--font-display)" }}>
                      {row.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50">
              <h2 className="font-black text-lg text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                Quick Links
              </h2>
            </div>
            <div className="divide-y divide-gray-50">
              {[
                { label: "My Orders", desc: `${orders.length} order${orders.length !== 1 ? "s" : ""}`, href: "/account/orders", icon: ShoppingBag },
                { label: "Track a Package", desc: "Enter tracking number", href: "/track", icon: Package },
                ...(session.user.role === "ADMIN"
                  ? [{ label: "Admin Dashboard", desc: "Manage store", href: "/admin", icon: Shield }]
                  : []),
              ].map((link) => (
                <Link key={link.href} href={link.href}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(12,81,63,0.08)" }}>
                    <link.icon size={18} style={{ color: "var(--forest-green)" }} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                      {link.label}
                    </p>
                    <p className="text-xs text-gray-400">{link.desc}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* Danger zone */}
          <div className="bg-white rounded-3xl shadow-sm p-6">
            <h2 className="font-black text-lg text-gray-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Account Actions
            </h2>
            <LogoutButton
              label="Sign Out of keeksarena"
              showIcon={true}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-red-100 text-red-500 font-bold text-sm hover:bg-red-50 transition-all"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
