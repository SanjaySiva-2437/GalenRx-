"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getCurrentProfile,
  updateProfile,
  sendPasswordReset,
} from "@/services/profile.service";
import { seedDemoInventory } from "@/services/demoSeed.service";

export default function SettingsPage() {
  const [profile, setProfile] =
    useState<any>(null);

  const [seeding, setSeeding] =
    useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const data =
      await getCurrentProfile();
    setProfile(data);
  }

  async function handleSave() {
    try {
      await updateProfile(profile.id, {
        full_name: profile.full_name,
        phone: profile.phone,
        expiry_30_enabled:
          profile.expiry_30_enabled,
        expiry_60_enabled:
          profile.expiry_60_enabled,
        dark_mode: profile.dark_mode,
      });

      localStorage.setItem(
        "dark_mode",
        String(profile.dark_mode)
      );

      if (profile.dark_mode) {
        document.documentElement.classList.add(
          "dark"
        );
      } else {
        document.documentElement.classList.remove(
          "dark"
        );
      }

      toast.success(
        "Settings saved successfully"
      );
    } catch (err: any) {
      toast.error(
        err?.message ||
          "Failed to save settings"
      );
    }
  }

  async function handleResetPassword() {
    try {
      await sendPasswordReset(
        profile.email
      );

      toast.success(
        "Password reset email sent"
      );
    } catch (err: any) {
      toast.error(
        err?.message ||
          "Failed to send reset email"
      );
    }
  }

  async function handleSeedDemo() {
    try {
      setSeeding(true);

      await seedDemoInventory();

      toast.success(
        "Demo inventory seeded successfully"
      );
    } catch (err: any) {
      toast.error(
        err?.message ||
          "Failed to seed demo data"
      );
    } finally {
      setSeeding(false);
    }
  }

  if (!profile) {
    return (
      <DashboardLayout>
        Loading...
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl space-y-8">
        <h1 className="text-3xl font-bold">
          Account Settings
        </h1>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6 space-y-4">
          <h2 className="text-xl font-bold">
            Profile Information
          </h2>

          <input
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-lg p-3 w-full"
            value={
              profile.full_name || ""
            }
            onChange={(e) =>
              setProfile({
                ...profile,
                full_name:
                  e.target.value,
              })
            }
            placeholder="Full Name"
          />

          <input
            disabled
            className="border border-slate-300 dark:border-slate-700 bg-gray-100 dark:bg-slate-800 rounded-lg p-3 w-full"
            value={
              profile.email || ""
            }
          />

          <input
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 rounded-lg p-3 w-full"
            value={
              profile.phone || ""
            }
            onChange={(e) =>
              setProfile({
                ...profile,
                phone:
                  e.target.value,
              })
            }
            placeholder="Phone Number"
          />

          <div className="border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
            Role:{" "}
            <strong>
              {profile.role}
            </strong>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6 space-y-4">
          <h2 className="text-xl font-bold">
            Notification Preferences
          </h2>

          <label className="flex gap-3 items-center">
            <input
              type="checkbox"
              checked={
                profile.expiry_30_enabled
              }
              onChange={(e) =>
                setProfile({
                  ...profile,
                  expiry_30_enabled:
                    e.target.checked,
                })
              }
            />
            30 Day Expiry Alerts
          </label>

          <label className="flex gap-3 items-center">
            <input
              type="checkbox"
              checked={
                profile.expiry_60_enabled
              }
              onChange={(e) =>
                setProfile({
                  ...profile,
                  expiry_60_enabled:
                    e.target.checked,
                })
              }
            />
            60 Day Expiry Alerts
          </label>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6 space-y-4">
          <h2 className="text-xl font-bold">
            Appearance
          </h2>

          <label className="flex gap-3 items-center">
            <input
              type="checkbox"
              checked={
                profile.dark_mode
              }
              onChange={(e) =>
                setProfile({
                  ...profile,
                  dark_mode:
                    e.target.checked,
                })
              }
            />
            Enable Dark Mode
          </label>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6 space-y-4">
          <h2 className="text-xl font-bold">
            Security
          </h2>

          <button
            onClick={
              handleResetPassword
            }
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg"
          >
            Send Password Reset Email
          </button>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6 space-y-4">
          <h2 className="text-xl font-bold">
            Demo Tools
          </h2>

          <button
            onClick={handleSeedDemo}
            disabled={seeding}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white px-4 py-2 rounded-lg"
          >
            {seeding
              ? "Seeding Demo Data..."
              : "Seed Demo Inventory"}
          </button>
        </section>

        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Save Changes
        </button>
      </div>
    </DashboardLayout>
  );
}