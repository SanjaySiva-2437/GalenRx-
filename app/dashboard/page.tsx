"use client";

import Skeleton from "@/components/ui/Skeleton";
import FadeIn from "@/components/ui/FadeIn";
import RevenueChart from "@/components/dashboard/RevenueChart";
import DashboardLayout from "@/components/layout/DashboardLayout";
import KpiCard from "@/components/dashboard/KpiCard";
import { useEffect, useState } from "react";
import { getDashboardAnalytics } from "@/services/analytics.service";

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  async function loadAnalytics() {
    const data = await getDashboardAnalytics();
    setAnalytics(data);
  }

  if (!analytics) {
    return (
      <DashboardLayout>
        <div className="space-y-8">
          <Skeleton className="h-32 w-full rounded-3xl" />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {Array.from({ length: 7 }).map(
              (_, i) => (
                <Skeleton
                  key={i}
                  className="h-28 rounded-2xl"
                />
              )
            )}
          </div>

          <Skeleton className="h-[320px] rounded-2xl" />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Skeleton className="h-64 rounded-2xl" />
            <Skeleton className="h-64 rounded-2xl" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <FadeIn>
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 sm:p-8 shadow-xl">
            <h1 className="text-2xl sm:text-4xl font-bold">
              Welcome Back 👋
            </h1>
            <p className="text-blue-100 mt-2 text-sm sm:text-base">
              Monitor pharmacy operations, inventory,
              sales, and expiry workflows in real time.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <KpiCard title="Revenue" value={`₹${analytics.revenue}`} color="bg-blue-500" />
            <KpiCard title="Profit" value={`₹${analytics.profit}`} color="bg-green-500" />
            <KpiCard title="Sales" value={analytics.totalSales} color="bg-purple-500" />
            <KpiCard title="Medicines" value={analytics.totalMedicines} color="bg-cyan-500" />
            <KpiCard title="Low Stock" value={analytics.lowStock} color="bg-orange-500" />
            <KpiCard title="Expired" value={analytics.expired} color="bg-red-500" />
            <KpiCard title="Near Expiry" value={analytics.nearExpiry} color="bg-yellow-500" />
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <RevenueChart sales={analytics.recentSales} />
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-slate-200 dark:border-slate-800 p-6">
              <h2 className="text-xl font-bold mb-4">
                Recent Sales
              </h2>

              <div className="space-y-3">
                {analytics.recentSales.map(
                  (sale: any) => (
                    <div
                      key={sale.id}
                      className="flex flex-col sm:flex-row sm:justify-between gap-2 border border-slate-200 dark:border-slate-800 rounded-lg p-3 bg-slate-50 dark:bg-slate-800"
                    >
                      <div>
                        <p className="font-semibold">
                          Sale #
                          {sale.id.slice(0, 6)}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {new Date(
                            sale.created_at
                          ).toLocaleString()}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p>₹{sale.total_amount}</p>
                        <p className="text-green-600 dark:text-green-400 text-sm">
                          +₹{sale.total_profit}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 shadow-lg border border-slate-200 dark:border-slate-800 p-6">
              <h2 className="text-xl font-bold mb-4">
                System Status
              </h2>

              <div className="space-y-4">
                <StatusRow label="Inventory Engine" status="Operational" color="bg-green-500" />
                <StatusRow label="Expiry Alert Engine" status="Running" color="bg-green-500" />
                <StatusRow label="Sales Tracking" status="Live" color="bg-green-500" />
                <StatusRow label="Email Notifications" status="Active" color="bg-green-500" />
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </DashboardLayout>
  );
}

function StatusRow({
  label,
  status,
  color,
}: {
  label: string;
  status: string;
  color: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-slate-50 dark:bg-slate-800">
      <span>{label}</span>

      <div className="flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${color}`} />
        <span className="font-medium">
          {status}
        </span>
      </div>
    </div>
  );
}