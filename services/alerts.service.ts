import { supabase } from "@/lib/supabase";

export async function getAlerts() {
  const { data, error } = await supabase
    .from("alerts")
    .select(`
      *,
      stock_batches (
        *,
        medicines (*)
      )
    `)
    .order("sent_at", { ascending: false });

  if (error) throw error;

  return data;
}

export async function resolveAlert(id: string) {
  const { error } = await supabase
    .from("alerts")
    .update({
      resolved: true,
    })
    .eq("id", id);

  if (error) throw error;
}