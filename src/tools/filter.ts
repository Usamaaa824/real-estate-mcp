import { z } from "zod";
import { filterByBudget } from "../database.js";

export const filterByBudgetSchema = z.object({
  city: z.enum(["Lahore", "Karachi", "Islamabad", "Rawalpindi"]).describe(
    "City to filter in"
  ),
  min_price: z.number().describe("Minimum price in PKR"),
  max_price: z.number().describe("Maximum price in PKR"),
});

export async function filterByBudgetHandler(
  input: z.infer<typeof filterByBudgetSchema>
) {
  const results = filterByBudget(
    input.city,
    input.min_price,
    input.max_price
  );

  if (results.length === 0) {
    return (
      `No properties found in ${input.city} between ` +
      `PKR ${input.min_price.toLocaleString()} and PKR ${input.max_price.toLocaleString()}.`
    );
  }

  const lines = results.map(
    (p) =>
      `[ID: ${p.id}] ${p.title}\n` +
      `  Price: PKR ${p.price_pkr.toLocaleString()}\n` +
      `  ${p.size_sqft} sqft | ${p.bedrooms} bed | ${p.bathrooms} bath | ${p.type}\n` +
      `  ${p.area}`
  );

  return (
    `Found ${results.length} properties in ${input.city} ` +
    `within your budget (sorted cheapest first):\n\n${lines.join("\n\n")}`
  );
}