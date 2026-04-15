"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Skeleton from "@/components/ui/Skeleton";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  processSale,
  getTodaySalesSummary,
} from "@/services/sales.service";
import {
  getMedicines,
  getStockBatches,
} from "@/services/inventory.service";
import { getCurrentProfile } from "@/services/profile.service";

export default function SalesPage() {
  const [medicines, setMedicines] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [medicineId, setMedicineId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);

    const [meds, stock, todaySummary] =
      await Promise.all([
        getMedicines(),
        getStockBatches(),
        getTodaySalesSummary(),
      ]);

    setMedicines(meds || []);
    setBatches(stock || []);
    setSummary(todaySummary);

    setLoading(false);
  }

  const selectedMedicine = useMemo(
    () =>
      medicines.find(
        (m) => m.id === medicineId
      ),
    [medicineId, medicines]
  );

  const medicineBatches = useMemo(
    () =>
      batches.filter(
        (b) =>
          b.medicine_id === medicineId
      ),
    [batches, medicineId]
  );

  const availableStock = medicineBatches.reduce(
    (sum, b) => sum + b.quantity,
    0
  );

  async function handleSale() {
    try {
      const profile =
        await getCurrentProfile();

      if (!profile) {
        toast.error("No profile found");
        return;
      }

      await processSale(
        medicineId,
        Number(quantity),
        profile.id
      );

      toast.success("Sale Processed");

      setMedicineId("");
      setQuantity("");

      loadData();
    } catch (err: any) {
      toast.error(
        err?.message ||
          "Failed to process sale"
      );
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <Skeleton className="h-72 rounded-2xl" />
            <Skeleton className="h-56 rounded-2xl" />
            <Skeleton className="h-64 rounded-2xl" />
          </div>

          <div className="space-y-6">
            <Skeleton className="h-64 rounded-2xl" />
            <Skeleton className="h-36 rounded-2xl" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6">
            <h1 className="text-2xl sm:text-3xl font-bold mb-6">
              Sales / POS
            </h1>

            <select
              className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-3 rounded w-full mb-4"
              value={medicineId}
              onChange={(e) =>
                setMedicineId(
                  e.target.value
                )
              }
            >
              <option value="">
                Select Medicine
              </option>

              {medicines.map((med) => (
                <option
                  key={med.id}
                  value={med.id}
                >
                  {med.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Quantity"
              className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-3 rounded w-full mb-4"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  e.target.value
                )
              }
            />

            <button
              onClick={handleSale}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
            >
              Process Sale
            </button>
          </div>

          {selectedMedicine && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold mb-4">
                Medicine Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoCard
                  label="Selling Price"
                  value={`₹${selectedMedicine.selling_price}`}
                />
                <InfoCard
                  label="Unit Cost"
                  value={`₹${selectedMedicine.unit_cost}`}
                />
                <InfoCard
                  label="Available Stock"
                  value={availableStock}
                />
                <InfoCard
                  label="Potential Profit"
                  value={`₹${
                    selectedMedicine.selling_price -
                    selectedMedicine.unit_cost
                  }`}
                />
              </div>
            </div>
          )}

          {medicineBatches.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold mb-4">
                Batch Breakdown
              </h2>

              <div className="space-y-3">
                {medicineBatches.map(
                  (batch) => (
                    <div
                      key={batch.id}
                      className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 flex flex-col sm:flex-row sm:justify-between gap-2 bg-slate-50 dark:bg-slate-800"
                    >
                      <span>
                        Batch: {batch.batch_number}
                      </span>
                      <span>
                        Qty: {batch.quantity}
                      </span>
                      <span>
                        Exp: {batch.expiry_date}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Today Summary
            </h2>

            {summary && (
              <div className="space-y-4">
                <InfoCard
                  label="Transactions"
                  value={summary.count}
                />
                <InfoCard
                  label="Revenue"
                  value={`₹${summary.totalRevenue}`}
                />
                <InfoCard
                  label="Profit"
                  value={`₹${summary.totalProfit}`}
                />
              </div>
            )}
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold">
              POS Status
            </h2>

            <p className="mt-3 text-blue-100">
              Inventory linked and ready.
              Sales will auto deduct stock
              using FEFO logic.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 bg-slate-50 dark:bg-slate-800">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="text-xl font-bold mt-1">
        {value}
      </p>
    </div>
  );
}