"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Skeleton from "@/components/ui/Skeleton";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  addMedicine,
  getMedicines,
  addStockBatch,
  getStockBatches,
} from "@/services/inventory.service";
import { getExpiryStatus } from "@/lib/expiry";

export default function InventoryPage() {
  const [medicines, setMedicines] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [medicineForm, setMedicineForm] = useState({
    name: "",
    generic_name: "",
    manufacturer: "",
    category: "",
    barcode: "",
    unit_cost: "",
    selling_price: "",
  });

  const [batchForm, setBatchForm] = useState({
    medicine_id: "",
    batch_number: "",
    quantity: "",
    expiry_date: "",
    supplier: "",
  });

  async function loadData() {
    setLoading(true);

    const meds = await getMedicines();
    const stock = await getStockBatches();

    setMedicines(meds || []);
    setBatches(stock || []);

    setLoading(false);
  }

  async function handleAddMedicine() {
    try {
      await addMedicine({
        ...medicineForm,
        unit_cost: Number(medicineForm.unit_cost),
        selling_price: Number(medicineForm.selling_price),
      });

      toast.success("Medicine added successfully");

      setMedicineForm({
        name: "",
        generic_name: "",
        manufacturer: "",
        category: "",
        barcode: "",
        unit_cost: "",
        selling_price: "",
      });

      loadData();
    } catch (err: any) {
      toast.error(
        err?.message || "Failed to add medicine"
      );
    }
  }

  async function handleAddBatch() {
    try {
      await addStockBatch({
        medicine_id: batchForm.medicine_id,
        batch_number: batchForm.batch_number,
        quantity: Number(batchForm.quantity),
        received_quantity: Number(batchForm.quantity),
        expiry_date: batchForm.expiry_date,
        supplier: batchForm.supplier,
      });

      toast.success("Stock batch added");

      setBatchForm({
        medicine_id: "",
        batch_number: "",
        quantity: "",
        expiry_date: "",
        supplier: "",
      });

      loadData();
    } catch (err: any) {
      toast.error(
        err?.message || "Failed to add batch"
      );
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const filteredBatches = useMemo(() => {
    return batches.filter((batch) => {
      const expiry = getExpiryStatus(batch.expiry_date);

      const matchesSearch =
        batch.medicines.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        expiry.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [batches, search, filter]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />

          <Skeleton className="h-14 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
          <Skeleton className="h-56 w-full rounded-2xl" />

          {Array.from({ length: 4 }).map(
            (_, i) => (
              <Skeleton
                key={i}
                className="h-28 w-full rounded-2xl"
              />
            )
          )}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-10">
        <h1 className="text-3xl font-bold">
          Inventory Management
        </h1>

        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Search medicine..."
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded"
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >
            <option value="all">All Statuses</option>
            <option value="Expired">Expired</option>
            <option value="30 Day Warning">
              30 Day Warning
            </option>
            <option value="60 Day Warning">
              60 Day Warning
            </option>
            <option value="Healthy">Healthy</option>
          </select>
        </div>

        <div className="space-y-4 border border-slate-200 dark:border-slate-800 p-4 rounded bg-white dark:bg-slate-900">
          <h2 className="font-bold text-xl">
            Add Medicine
          </h2>

          <div className="grid grid-cols-2 gap-4">
            {Object.keys(medicineForm).map(
              (key) => (
                <input
                  key={key}
                  placeholder={key}
                  className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded"
                  value={
                    (medicineForm as any)[key]
                  }
                  onChange={(e) =>
                    setMedicineForm({
                      ...medicineForm,
                      [key]:
                        e.target.value,
                    })
                  }
                />
              )
            )}
          </div>

          <button
            onClick={handleAddMedicine}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Add Medicine
          </button>
        </div>

        <div className="space-y-4 border border-slate-200 dark:border-slate-800 p-4 rounded bg-white dark:bg-slate-900">
          <h2 className="font-bold text-xl">
            Add Stock Batch
          </h2>

          <select
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded w-full"
            value={batchForm.medicine_id}
            onChange={(e) =>
              setBatchForm({
                ...batchForm,
                medicine_id:
                  e.target.value,
              })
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
            placeholder="Batch Number"
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded w-full"
            value={batchForm.batch_number}
            onChange={(e) =>
              setBatchForm({
                ...batchForm,
                batch_number:
                  e.target.value,
              })
            }
          />

          <input
            placeholder="Quantity"
            type="number"
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded w-full"
            value={batchForm.quantity}
            onChange={(e) =>
              setBatchForm({
                ...batchForm,
                quantity:
                  e.target.value,
              })
            }
          />

          <input
            type="date"
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded w-full"
            value={batchForm.expiry_date}
            onChange={(e) =>
              setBatchForm({
                ...batchForm,
                expiry_date:
                  e.target.value,
              })
            }
          />

          <input
            placeholder="Supplier"
            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-2 rounded w-full"
            value={batchForm.supplier}
            onChange={(e) =>
              setBatchForm({
                ...batchForm,
                supplier:
                  e.target.value,
              })
            }
          />

          <button
            onClick={handleAddBatch}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Add Stock Batch
          </button>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">
            Current Stock
          </h2>

          {filteredBatches.map((batch) => {
            const expiry =
              getExpiryStatus(
                batch.expiry_date
              );

            return (
              <div
                key={batch.id}
                className="border border-slate-200 dark:border-slate-800 p-4 rounded bg-white dark:bg-slate-900 shadow"
              >
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-bold text-lg">
                      {
                        batch.medicines
                          .name
                      }
                    </h3>

                    <p>
                      Batch:{" "}
                      {
                        batch.batch_number
                      }
                    </p>
                    <p>
                      Qty:{" "}
                      {batch.quantity}
                    </p>
                    <p>
                      Expiry:{" "}
                      {
                        batch.expiry_date
                      }
                    </p>
                  </div>

                  <span
                    className={`${expiry.color} text-white px-3 py-1 rounded h-fit`}
                  >
                    {expiry.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}