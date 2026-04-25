"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", { ...form, redirect: false });
    setLoading(false);
    if (res?.error) {
      toast.error("Invalid email or password", {
        style: { borderRadius: "12px" }
      });
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  }

  async function handleGoogle() {
    await signIn("google", { callbackUrl });
  }

  return (
    <div className="min-h-screen flex" style={{ background: "var(--soft-cream)" }}>
      {/* Left panel — desktop only */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden"
        style={{ background: "var(--forest-green)" }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full opacity-20 animate-float"
          style={{ background: "var(--warm-yellow)" }} />
        <div className="absolute top-20 -left-10 w-48 h-48 rounded-full opacity-10 animate-float2"
          style={{ background: "var(--vibrant-orange)" }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
            style={{ background: "var(--warm-yellow)", color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
            K
          </div>
          <span className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>
            keeksarena
          </span>
        </div>

        {/* Hero text */}
        <div className="relative">
          <h2 className="font-black text-5xl text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}>
            Shop Smarter,<br />
            <span style={{ color: "var(--warm-yellow)" }}>Live Better.</span>
          </h2>
          <p className="text-green-100 text-lg leading-relaxed max-w-sm">
            Join thousands of happy customers discovering amazing products every day.
          </p>
        </div>

        {/* Stats */}
        <div className="relative flex gap-8">
          {[{ v: "10K+", l: "Customers" }, { v: "500+", l: "Products" }, { v: "4.9★", l: "Rating" }].map((s) => (
            <div key={s.l}>
              <p className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>{s.v}</p>
              <p className="text-green-200 text-sm">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-up">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm"
              style={{ background: "var(--forest-green)", color: "white", fontFamily: "var(--font-display)" }}>
              K
            </div>
            <span className="text-xl font-black" style={{ fontFamily: "var(--font-display)", color: "var(--forest-green)" }}>
              keeksarena
            </span>
          </div>

          <h1 className="font-black text-3xl text-gray-900 mb-1" style={{ fontFamily: "var(--font-display)" }}>
            Welcome back 👋
          </h1>
          <p className="text-gray-500 mb-8">Sign in to your account to continue</p>

          {/* Google */}
          <button onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border-2 border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition-all mb-5"
            style={{ fontFamily: "var(--font-display)" }}>
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z"/>
              <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.18-2.54H1.83v2.07A8 8 0 008.98 17z"/>
              <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 010-3.04V5.41H1.83a8 8 0 000 7.18l2.67-2.07z"/>
              <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.83 5.4L4.5 7.49a4.77 4.77 0 014.48-3.31z"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-4 mb-5">
            <hr className="flex-1 border-gray-200" />
            <span className="text-xs text-gray-400 font-medium">or sign in with email</span>
            <hr className="flex-1 border-gray-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Email Address
              </label>
              <input type="email" required value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-gray-200 text-sm outline-none focus:border-green-forest transition-colors bg-white"
                style={{ fontFamily: "var(--font-body)" }} />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} required value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full px-4 py-3.5 pr-12 rounded-2xl border-2 border-gray-200 text-sm outline-none focus:border-green-forest transition-colors bg-white"
                  style={{ fontFamily: "var(--font-body)" }} />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-orange w-full flex items-center justify-center gap-2 py-4 text-base mt-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <> Sign In <ArrowRight size={18} /> </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link href="/auth/register" className="font-bold hover:underline"
              style={{ color: "var(--vibrant-orange)" }}>
              Create one
            </Link>
          </p>

          {/* Demo hint */}
          <div className="mt-4 p-3 rounded-2xl border border-dashed border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Admin demo:</span>{" "}
              admin@keeksarena.com / admin123
            </p>
          </div>

          <Link href="/" className="block text-center text-xs text-gray-400 hover:text-gray-600 mt-5 transition-colors">
            ← Back to store
          </Link>
        </div>
      </div>
    </div>
  );
}
