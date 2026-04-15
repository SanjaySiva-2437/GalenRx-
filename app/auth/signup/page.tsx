"use client";

import { useState } from "react";
import { signUp } from "@/services/auth.service";
import toast from "react-hot-toast";
import Link from "next/link";

export default function SignupPage() {
  const [fullName, setFullName] =
    useState("");
  const [email, setEmail] =
    useState("");
  const [password, setPassword] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  const handleSignup = async () => {
    try {
      setLoading(true);

      await signUp(
        email,
        password,
        fullName
      );

      toast.success(
        "Signup successful!"
      );
    } catch (error: any) {
      toast.error(
        error?.message ||
          "Signup failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-100 dark:bg-slate-950">
      {/* Branding Side */}
      <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-16">
        <h1 className="text-5xl font-bold mb-4">
          GalenRx
        </h1>

        <p className="text-blue-100 text-lg max-w-md">
          Create your pharmacy account
          and begin managing inventory,
          sales, expiry alerts, and
          analytics in one platform.
        </p>
      </div>

      {/* Signup Form */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-8 space-y-6">
          <div>
            <h2 className="text-3xl font-bold">
              Create Account
            </h2>

            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Start your pharmacy setup
            </p>
          </div>

          <input
            className="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 rounded-xl"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) =>
              setFullName(
                e.target.value
              )
            }
          />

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
            onClick={handleSignup}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-xl p-3 font-medium transition"
          >
            {loading
              ? "Creating Account..."
              : "Sign Up"}
          </button>

          <p className="text-sm text-center text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}