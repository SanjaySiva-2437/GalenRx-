"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useEffect, useMemo, useState } from "react";
import {
  getAlerts,
  resolveAlert,
} from "@/services/alerts.service";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] =
    useState("all");

  useEffect(() => {
    loadAlerts();
  }, []);

  async function loadAlerts() {
    const data = await getAlerts();
    setAlerts(data || []);
  }

  async function handleResolve(id: string) {
    await resolveAlert(id);
    loadAlerts();
  }

  const filteredAlerts = useMemo(() => {
    return alerts.filter((alert) => {
      const matchesSearch =
        alert.stock_batches.medicines.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =
        filter === "all" ||
        (filter === "resolved" &&
          alert.resolved) ||
        (filter === "unresolved" &&
          !alert.resolved);

      return (
        matchesSearch &&
        matchesFilter
      );
    });
  }, [alerts, search, filter]);

  const unresolved =
    alerts.filter(
      (a) => !a.resolved
    ).length;

  const resolved =
    alerts.filter(
      (a) => a.resolved
    ).length;

  const critical =
    alerts.filter(
      (a) =>
        a.alert_type === "30_day" &&
        !a.resolved
    ).length;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">
          Expiry Alerts Center
        </h1>

        {/* KPI */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard
            title="Unresolved"
            value={unresolved}
            color="border-red-500"
          />
          <StatCard
            title="Resolved"
            value={resolved}
            color="border-green-500"
          />
          <StatCard
            title="Critical"
            value={critical}
            color="border-orange-500"
          />
        </div>

        {/* Search / Filter */}
        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Search medicine..."
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-lg p-3"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <select
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-lg p-3"
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
          >
            <option value="all">
              All Alerts
            </option>
            <option value="resolved">
              Resolved
            </option>
            <option value="unresolved">
              Unresolved
            </option>
          </select>
        </div>

        {/* Alert Cards */}
        <div className="space-y-4">
          {filteredAlerts.map(
            (alert) => (
              <div
                key={alert.id}
                className={`rounded-2xl shadow border border-slate-200 dark:border-slate-800 p-6 ${
                  alert.resolved
                    ? "bg-gray-50 dark:bg-slate-800"
                    : "bg-white dark:bg-slate-900"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex gap-3 items-center">
                      <h2 className="font-bold text-xl">
                        {
                          alert
                            .stock_batches
                            .medicines
                            .name
                        }
                      </h2>

                      <Badge
                        type={
                          alert.alert_type
                        }
                      />
                    </div>

                    <p>
                      Batch:{" "}
                      {
                        alert
                          .stock_batches
                          .batch_number
                      }
                    </p>

                    <p>
                      Expiry:{" "}
                      {
                        alert
                          .stock_batches
                          .expiry_date
                      }
                    </p>

                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Created:{" "}
                      {new Date(
                        alert.sent_at
                      ).toLocaleString()}
                    </p>
                  </div>

                  {!alert.resolved && (
                    <button
                      onClick={() =>
                        handleResolve(
                          alert.id
                        )
                      }
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                    >
                      Resolve
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

function StatCard({
  title,
  value,
  color,
}: any) {
  return (
    <div
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl border-l-4 ${color} shadow p-5`}
    >
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="text-3xl font-bold">
        {value}
      </p>
    </div>
  );
}

function Badge({
  type,
}: {
  type: string;
}) {
  const styles =
    type === "30_day"
      ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300";

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${styles}`}
    >
      {type}
    </span>
  );
}