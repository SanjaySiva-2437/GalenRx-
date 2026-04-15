import { serve } from "https://deno.land/std/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js";
import { Resend } from "npm:resend";

serve(async () => {
  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const resend = new Resend(
      Deno.env.get("RESEND_API_KEY")!
    );

    const today = new Date();

    const { data: batches } = await supabase
      .from("stock_batches")
      .select(`*, medicines (*)`);

    for (const batch of batches || []) {
      const expiry = new Date(batch.expiry_date);

      const daysLeft = Math.ceil(
        (expiry.getTime() - today.getTime()) /
        (1000 * 60 * 60 * 24)
      );

      let alertType: string | null = null;

      if (daysLeft <= 30) alertType = "30_day";
      else if (daysLeft <= 60) alertType = "60_day";

      if (!alertType) continue;

      const { data: existing } = await supabase
        .from("alerts")
        .select("*")
        .eq("stock_batch_id", batch.id)
        .eq("alert_type", alertType)
        .single();

      if (existing) continue;

      const emailResult = await resend.emails.send({
        from: "onboarding@resend.dev",
        to: "dazzlingice37@gmail.com",
        subject: `Expiry Alert: ${batch.medicines.name}`,
        html: `
          <h2>Medicine Expiry Alert</h2>
          <p>${batch.medicines.name}</p>
          <p>Batch: ${batch.batch_number}</p>
          <p>Expires In: ${daysLeft} Days</p>
        `,
      });

      if (emailResult.error) {
        return new Response(
          JSON.stringify(emailResult.error, null, 2),
          { status: 500 }
        );
      }

      await supabase.from("alerts").insert({
        stock_batch_id: batch.id,
        alert_type: alertType,
      });
    }

    return new Response("Expiry scan complete");
  } catch (err: any) {
    return new Response(
      err?.message || String(err),
      { status: 500 }
    );
  }
});