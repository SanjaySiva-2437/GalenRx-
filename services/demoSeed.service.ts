import { supabase } from "@/lib/supabase";

export async function seedDemoInventory() {
  const { count } = await supabase
    .from("medicines")
    .select("*", {
      count: "exact",
      head: true,
    });

  if ((count ?? 0) > 0) {
    throw new Error(
      "Inventory already contains data. Clear existing data before seeding again."
    );
  }

  const medicines = [
    {
      name: "Paracetamol 500mg",
      generic_name: "Acetaminophen",
      manufacturer: "Sun Pharma",
      category: "Pain Relief",
      barcode: "MED001",
      unit_cost: 2,
      selling_price: 5,
    },
    {
      name: "Amoxicillin 250mg",
      generic_name: "Amoxicillin",
      manufacturer: "Cipla",
      category: "Antibiotic",
      barcode: "MED002",
      unit_cost: 8,
      selling_price: 15,
    },
    {
      name: "Cetirizine 10mg",
      generic_name: "Cetirizine",
      manufacturer: "Dr Reddy",
      category: "Allergy",
      barcode: "MED003",
      unit_cost: 3,
      selling_price: 8,
    },
    {
      name: "Omeprazole 20mg",
      generic_name: "Omeprazole",
      manufacturer: "Lupin",
      category: "Gastric",
      barcode: "MED004",
      unit_cost: 6,
      selling_price: 12,
    },
    {
      name: "Metformin 500mg",
      generic_name: "Metformin",
      manufacturer: "Abbott",
      category: "Diabetes",
      barcode: "MED005",
      unit_cost: 5,
      selling_price: 11,
    },
  ];

  const { data: insertedMeds, error } =
    await supabase
      .from("medicines")
      .insert(medicines)
      .select();

  if (error) throw error;

  const batches = insertedMeds.map(
    (med, i) => ({
      medicine_id: med.id,
      batch_number: `BATCH-${100 + i}`,
      quantity: 100 + i * 20,
      received_quantity: 100 + i * 20,
      supplier: "Apollo Distributors",
      expiry_date: new Date(
        Date.now() +
          (90 + i * 30) *
            24 *
            60 *
            60 *
            1000
      )
        .toISOString()
        .split("T")[0],
    })
  );

  const { error: batchError } =
    await supabase
      .from("stock_batches")
      .insert(batches);

  if (batchError) throw batchError;
}