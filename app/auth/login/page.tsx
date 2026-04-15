"use client";

import { useState } from "react";
import { signIn } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      await signIn(email, password);

      toast.success("Login successful");

      router.push("/dashboard");
    } catch (error: any) {
      toast.error(
        error?.message ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-100 dark:bg-slate-950">
      {/* Left Branding Panel */}
      <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-16">
        <h1 className="text-5xl font-bold mb-4">
          GalenRx
        </h1>

        <p className="text-blue-100 text-lg max-w-md">
          Intelligent pharmacy inventory,
          expiry monitoring, sales tracking,
          and analytics — all in one platform.
        </p>
      </div>

      {/* Login Form */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-8 space-y-6">
          <div>
            <h2 className="text-3xl font-bold">
              Welcome Back
            </h2>

            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Login to continue to your dashboard
            </p>
          </div>

          <input
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 rounded-xl"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
          />

          <input
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 rounded-xl"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
          />

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-xl p-3 font-medium transition"
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}