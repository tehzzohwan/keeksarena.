"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error ?? "Registration failed");
        setLoading(false);
        return;
      }
      await signIn("credentials", { email: form.email, password: form.password, redirect: false });
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: "var(--soft-cream)" }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden"
        style={{ background: "var(--forest-green)" }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full opacity-20 animate-float"
          style={{ background: "var(--warm-yellow)" }} />

        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm"
            style={{ background: "var(--warm-yellow)", color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
            K
          </div>
          <span className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>
            keeksarena
          </span>
        </div>

        <div className="relative">
          <h2 className="font-black text-5xl text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}>
            Join the<br />
            <span style={{ color: "var(--warm-yellow)" }}>keeksarena</span><br />
            family today.
          </h2>
          <p className="text-green-100 text-lg max-w-sm">
            Create your free account and start discovering amazing products.
          </p>
        </div>

        <div className="relative flex gap-8">
          {[{ v: "Free", l: "To Join" }, { v: "24/7", l: "Support" }, { v: "30-Day", l: "Returns" }].map((s) => (
            <div key={s.l}>
              <p className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>{s.v}</p>
              <p className="text-green-200 text-sm">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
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
            Create account 🎉
          </h1>
          <p className="text-gray-500 mb-8">Start shopping in less than a minute</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "Full Name", key: "name", type: "text", placeholder: "Jane Smith" },
              { label: "Email Address", key: "email", type: "email", placeholder: "you@example.com" },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                  {field.label}
                </label>
                <input type={field.type} required
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="w-full px-4 py-3.5 rounded-2xl border-2 border-gray-200 text-sm outline-none focus:border-green-forest transition-colors bg-white"
                  style={{ fontFamily: "var(--font-body)" }} />
              </div>
            ))}

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} required minLength={8}
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  placeholder="At least 8 characters"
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
                <> Create Account <ArrowRight size={18} /> </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-bold hover:underline"
              style={{ color: "var(--vibrant-orange)" }}>
              Sign in
            </Link>
          </p>

          <Link href="/" className="block text-center text-xs text-gray-400 hover:text-gray-600 mt-5 transition-colors">
            ← Back to store
          </Link>
        </div>
      </div>
    </div>
  );
}
