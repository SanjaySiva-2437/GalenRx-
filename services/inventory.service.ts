import { supabase } from "@/lib/supabase";

export async function addMedicine(payload: any) {
  const { data, error } = await supabase
    .from("medicines")
    .insert(payload)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getMedicines() {
  const { data, error } = await supabase
    .from("medicines")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function addStockBatch(payload: any) {
  const { data, error } = await supabase
    .from("stock_batches")
    .insert(payload)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function getStockBatches() {
  const { data, error } = await supabase
    .from("stock_batches")
    .select(`
      *,
      medicines (*)
    `)
    .order("expiry_date", { ascending: true });

  if (error) throw error;

  return data;
}