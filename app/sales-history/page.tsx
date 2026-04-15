"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getSalesHistory } from "@/services/sales.service";

export default function SalesHistoryPage() {
  const [sales, setSales] = useState<any[]>([]);

  useEffect(() => {
    loadSales();
  }, []);

  async function loadSales() {
    const data = await getSalesHistory();
    setSales(data || []);
  }

  function exportCSV() {
    try {
      const rows = sales.flatMap((sale) =>
        sale.sale_items.map((item: any) => ({
          sale_id: sale.id,
          created_at: sale.created_at,
          medicine:
            item.stock_batches.medicines.name,
          quantity: item.quantity,
          profit: item.profit,
          total_sale_amount:
            sale.total_amount,
          total_sale_profit:
            sale.total_profit,
        }))
      );

      const csv =
        [
          Object.keys(rows[0]).join(","),
          ...rows.map((row) =>
            Object.values(row).join(",")
          ),
        ].join("\n");

      const blob = new Blob([csv], {
        type: "text/csv",
      });

      const url =
        window.URL.createObjectURL(blob);

      const a =
        document.createElement("a");

      a.href = url;
      a.download =
        "sales-history-export.csv";
      a.click();

      window.URL.revokeObjectURL(url);

      toast.success("CSV Exported");
    } catch {
      toast.error("Export failed");
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <h1 className="text-3xl font-bold">
            Sales History
          </h1>

          <button
            onClick={exportCSV}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            Export CSV
          </button>
        </div>

        {sales.map((sale) => (
          <div
            key={sale.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded shadow p-6 space-y-4"
          >
            <div className="flex justify-between">
              <div>
                <p className="font-bold">
                  Sale ID:{" "}
                  {sale.id.slice(0, 8)}
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  {new Date(
                    sale.created_at
                  ).toLocaleString()}
                </p>
              </div>

              <div className="text-right">
                <p>
                  Revenue: ₹
                  {sale.total_amount}
                </p>
                <p className="text-green-600 dark:text-green-400 font-semibold">
                  Profit: ₹
                  {sale.total_profit}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2">
              {sale.sale_items.map(
                (item: any) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-sm bg-slate-50 dark:bg-slate-800 rounded-lg px-3 py-2"
                  >
                    <span>
                      {
                        item
                          .stock_batches
                          .medicines
                          .name
                      }
                    </span>

                    <span>
                      Qty:{" "}
                      {
                        item.quantity
                      }
                    </span>

                    <span>
                      Profit: ₹
                      {
                        item.profit
                      }
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}