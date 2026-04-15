import { supabase } from "@/lib/supabase";

export async function processSale(
  medicineId: string,
  quantityToSell: number,
  soldBy: string
) {
  try {
    const { data: batches, error: batchError } =
      await supabase
        .from("stock_batches")
        .select(`*, medicines (*)`)
        .eq("medicine_id", medicineId)
        .gt("quantity", 0)
        .order("expiry_date", { ascending: true });

    if (batchError) throw batchError;

    if (!batches?.length) {
      throw new Error("No stock available");
    }

    let remaining = quantityToSell;
    let totalAmount = 0;
    let totalProfit = 0;

    const saleItems: any[] = [];

    for (const batch of batches) {
      if (remaining <= 0) break;

      const deductQty = Math.min(
        batch.quantity,
        remaining
      );

      const revenue =
        deductQty *
        Number(batch.medicines.selling_price);

      const profit =
        deductQty *
        (Number(batch.medicines.selling_price) -
          Number(batch.medicines.unit_cost));

      totalAmount += revenue;
      totalProfit += profit;

      saleItems.push({
        stock_batch_id: batch.id,
        quantity: deductQty,
        unit_price: batch.medicines.selling_price,
        cost_price: batch.medicines.unit_cost,
        profit,
      });

      const { error: updateError } = await supabase
        .from("stock_batches")
        .update({
          quantity: batch.quantity - deductQty,
        })
        .eq("id", batch.id);

      if (updateError) throw updateError;

      remaining -= deductQty;
    }

    if (remaining > 0) {
      throw new Error("Insufficient stock");
    }

    const { data: sale, error: saleError } =
      await supabase
        .from("sales")
        .insert({
          sold_by: soldBy,
          total_amount: totalAmount,
          total_profit: totalProfit,
        })
        .select()
        .single();

    if (saleError) throw saleError;

    const { error: itemError } = await supabase
      .from("sale_items")
      .insert(
        saleItems.map((item) => ({
          ...item,
          sale_id: sale.id,
        }))
      );

    if (itemError) throw itemError;

    return sale;
  } catch (err) {
    console.error("PROCESS SALE ERROR:", err);
    throw err;
  }
}

export async function getSalesHistory() {
  const { data, error } = await supabase
    .from("sales")
    .select(`
      *,
      sale_items (
        *,
        stock_batches (
          *,
          medicines (*)
        )
      )
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function getTodaySalesSummary() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from("sales")
    .select("*")
    .gte("created_at", today.toISOString());

  if (error) throw error;

  const sales = data || [];

  return {
    totalRevenue: sales.reduce(
      (sum, s) => sum + Number(s.total_amount),
      0
    ),
    totalProfit: sales.reduce(
      (sum, s) => sum + Number(s.total_profit),
      0
    ),
    count: sales.length,
  };
}