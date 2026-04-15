"use client";

import { signOut } from "@/services/auth.service";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  async function handleLogout() {
    await signOut();
    router.push("/auth/login");
  }

  return (
    <header className="min-h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 lg:px-8 py-4 shadow-sm">
      <div>
        <h2 className="text-lg sm:text-xl font-bold">
          GalenRx Dashboard
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Pharmacy Operations Center
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
      >
        Logout
      </button>
    </header>
  );
}