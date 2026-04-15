import { supabase } from "@/lib/supabase";
import { getExpiryStatus } from "@/lib/expiry";

export async function getDashboardAnalytics() {
  const [
    salesRes,
    batchesRes,
    medicinesRes,
  ] = await Promise.all([
    supabase.from("sales").select("*"),
    supabase
      .from("stock_batches")
      .select(`*, medicines (*)`),
    supabase.from("medicines").select("*"),
  ]);

  if (salesRes.error) throw salesRes.error;
  if (batchesRes.error) throw batchesRes.error;
  if (medicinesRes.error) throw medicinesRes.error;

  const sales = salesRes.data || [];
  const batches = batchesRes.data || [];

  const revenue = sales.reduce(
    (sum, sale) => sum + Number(sale.total_amount),
    0
  );

  const profit = sales.reduce(
    (sum, sale) => sum + Number(sale.total_profit),
    0
  );

  const expired = batches.filter(
    (b) =>
      getExpiryStatus(b.expiry_date).status ===
      "Expired"
  ).length;

  const nearExpiry = batches.filter((b) => {
    const status = getExpiryStatus(
      b.expiry_date
    ).status;

    return (
      status === "30 Day Warning" ||
      status === "60 Day Warning"
    );
  }).length;

  const lowStock = batches.filter(
    (b) => b.quantity <= 10
  ).length;

  return {
    revenue,
    profit,
    totalSales: sales.length,
    totalMedicines: medicinesRes.data?.length || 0,
    lowStock,
    expired,
    nearExpiry,
    recentSales: sales
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      )
      .slice(0, 5),
  };
}

export async function getAdvancedAnalytics() {
  const [
    salesItemsRes,
    stockRes,
    salesRes,
  ] = await Promise.all([
    supabase
      .from("sale_items")
      .select(`
        *,
        stock_batches (
          *,
          medicines (*)
        )
      `),

    supabase
      .from("stock_batches")
      .select(`
        *,
        medicines (*)
      `),

    supabase.from("sales").select("*"),
  ]);

  if (salesItemsRes.error)
    throw salesItemsRes.error;

  if (stockRes.error)
    throw stockRes.error;

  if (salesRes.error)
    throw salesRes.error;

  const saleItems =
    salesItemsRes.data || [];

  const stock =
    stockRes.data || [];

  const sales =
    salesRes.data || [];

  const topSellingMap =
    new Map();

  for (const item of saleItems) {
    const medName =
      item.stock_batches
        .medicines.name;

    topSellingMap.set(
      medName,
      (topSellingMap.get(
        medName
      ) || 0) + item.quantity
    );
  }

  const topSelling =
    Array.from(
      topSellingMap.entries()
    )
      .map(([name, qty]) => ({
        name,
        qty,
      }))
      .sort(
        (a, b) =>
          b.qty - a.qty
      )
      .slice(0, 5);

  const lowStock =
    stock
      .filter(
        (b) =>
          b.quantity <= 10
      )
      .sort(
        (a, b) =>
          a.quantity -
          b.quantity
      )
      .slice(0, 10);

  const revenue =
    sales.reduce(
      (sum, s) =>
        sum +
        Number(
          s.total_amount
        ),
      0
    );

  const profit =
    sales.reduce(
      (sum, s) =>
        sum +
        Number(
          s.total_profit
        ),
      0
    );

  const margin =
    revenue
      ? (
          (profit /
            revenue) *
          100
        ).toFixed(1)
      : 0;

  return {
    topSelling,
    lowStock,
    revenue,
    profit,
    margin,
  };
}