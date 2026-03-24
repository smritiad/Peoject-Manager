"use client";

import { useRouter } from "next/navigation";
import { logout } from "@/lib/api";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  return (
    <button
      onClick={handleLogout}
      className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black px-4 py-2 rounded-xl transition-all hover:bg-white/50 active:scale-95"
    >
      Sign Out
    </button>
  );
}
