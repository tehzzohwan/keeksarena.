"use client";

import { logoutAction } from "@/lib/actions/auth";
import { LogOut } from "lucide-react";
import { useState } from "react";

interface LogoutButtonProps {
  className?: string;
  showIcon?: boolean;
  label?: string;
}

export default function LogoutButton({
  className,
  showIcon = true,
  label = "Sign Out",
}: LogoutButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await logoutAction();
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className={className}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        showIcon && <LogOut size={15} />
      )}
      {loading ? "Signing out…" : label}
    </button>
  );
}
