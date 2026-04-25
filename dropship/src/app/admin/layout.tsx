import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingBag, BarChart3, LogOut, Store } from "lucide-react";
import { signOut } from "@/lib/auth";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") redirect("/auth/login");

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#0a0a0a" }}>
      {/* Sidebar */}
      <aside className="w-64 flex flex-col shrink-0 border-r border-white/5"
        style={{ background: "#111111" }}>
        {/* Logo */}
        <div className="px-6 py-5 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm group-hover:scale-105 transition-transform"
              style={{ background: "var(--forest-green)", color: "white", fontFamily: "var(--font-display)" }}>
              K
            </div>
            <div>
              <p className="font-black text-white text-base leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                keeksarena
              </p>
              <p className="text-xs" style={{ color: "var(--vibrant-orange)" }}>Admin Panel</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all group text-gray-400 hover:text-white hover:bg-white/5"
              style={{ fontFamily: "var(--font-display)" }}>
              <item.icon size={17} />
              {item.label}
            </Link>
          ))}

          <div className="pt-3 mt-3 border-t border-white/5">
            <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all text-gray-500 hover:text-white hover:bg-white/5"
              style={{ fontFamily: "var(--font-display)" }}>
              <Store size={17} />
              View Store
            </Link>
          </div>
        </nav>

        {/* User */}
        <div className="px-3 py-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-4 py-3 mb-1">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs shrink-0"
              style={{ background: "var(--forest-green)", color: "white", fontFamily: "var(--font-display)" }}>
              {session.user.name?.charAt(0) ?? "A"}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold truncate" style={{ fontFamily: "var(--font-display)" }}>
                {session.user.name}
              </p>
              <p className="text-gray-500 text-xs truncate">{session.user.email}</p>
            </div>
          </div>

          <form action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}>
            <button type="submit"
              className="w-full flex items-center gap-2 px-4 py-2.5 text-gray-500 hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all text-sm font-semibold"
              style={{ fontFamily: "var(--font-display)" }}>
              <LogOut size={15} /> Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto" style={{ background: "var(--soft-cream)" }}>
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
