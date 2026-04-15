"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useEffect, useState } from "react";
import { getAdvancedAnalytics } from "@/services/analytics.service";

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  async function loadAnalytics() {
    const res =
      await getAdvancedAnalytics();
    setData(res);
  }

  if (!data) {
    return (
      <DashboardLayout>
        Loading...
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">
          Advanced Analytics
        </h1>

        <div className="grid grid-cols-3 gap-4">
          <MetricCard
            title="Revenue"
            value={`₹${data.revenue}`}
          />
          <MetricCard
            title="Profit"
            value={`₹${data.profit}`}
          />
          <MetricCard
            title="Profit Margin"
            value={`${data.margin}%`}
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Top Selling */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Top Selling Medicines
            </h2>

            <div className="space-y-3">
              {data.topSelling.map(
                (item: any) => (
                  <div
                    key={item.name}
                    className="flex justify-between border border-slate-200 dark:border-slate-800 rounded-lg p-3 bg-slate-50 dark:bg-slate-800"
                  >
                    <span>
                      {item.name}
                    </span>
                    <span className="font-bold">
                      {item.qty} sold
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Low Stock */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Low Stock Risk
            </h2>

            <div className="space-y-3">
              {data.lowStock.map(
                (batch: any) => (
                  <div
                    key={batch.id}
                    className="flex justify-between border border-slate-200 dark:border-slate-800 rounded-lg p-3 bg-slate-50 dark:bg-slate-800"
                  >
                    <span>
                      {
                        batch
                          .medicines
                          .name
                      }
                    </span>
                    <span className="text-red-600 dark:text-red-400 font-bold">
                      {
                        batch.quantity
                      } left
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function MetricCard({
  title,
  value,
}: any) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="text-3xl font-bold">
        {value}
      </p>
    </div>
  );
}