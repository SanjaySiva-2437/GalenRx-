const { createClient } = require("@supabase/supabase-js");
const { faker } = require("@faker-js/faker");

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const medicineNames = [
  "Paracetamol",
  "Amoxicillin",
  "Ibuprofen",
  "Cetirizine",
  "Azithromycin",
  "Metformin",
  "Omeprazole",
  "Dolo 650",
  "Crocin",
  "Pantoprazole",
];

async function seed() {
  for (let i = 0; i < 100; i++) {
    const medName =
      medicineNames[
        Math.floor(
          Math.random() * medicineNames.length
        )
      ] +
      " " +
      faker.number.int({ min: 100, max: 999 });

    const unitCost = faker.number.int({
      min: 5,
      max: 100,
    });

    const sellingPrice =
      unitCost +
      faker.number.int({ min: 5, max: 50 });

    const { data: med } = await supabase
      .from("medicines")
      .insert({
        name: medName,
        generic_name: medName,
        manufacturer:
          faker.company.name(),
        category: "Tablet",
        barcode:
          faker.string.numeric(12),
        unit_cost: unitCost,
        selling_price: sellingPrice,
      })
      .select()
      .single();

    const batchCount =
      faker.number.int({ min: 1, max: 4 });

    for (let j = 0; j < batchCount; j++) {
      const expiry = faker.date.future({
        years: 2,
      });

      if (Math.random() < 0.15) {
        expiry.setDate(
          expiry.getDate() -
            faker.number.int({
              min: 400,
              max: 700,
            })
        );
      }

      await supabase
        .from("stock_batches")
        .insert({
          medicine_id: med.id,
          batch_number:
            faker.string.alphanumeric(8),
          quantity: faker.number.int({
            min: 5,
            max: 150,
          }),
          received_quantity:
            faker.number.int({
              min: 20,
              max: 200,
            }),
          expiry_date: expiry
            .toISOString()
            .split("T")[0],
          supplier:
            faker.company.name(),
        });
    }
  }

  console.log("Demo data seeded!");
}

seed();