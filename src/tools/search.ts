import { z } from "zod";
import { searchByCity, searchByCityAndArea } from "../database.js";

export const searchPropertiesSchema = z.object({
  city: z.enum(["Lahore", "Karachi", "Islamabad", "Rawalpindi"]).describe(
    "City to search in"
  ),
  area: z.string().optional().describe(
    "Specific area or neighbourhood e.g. DHA Phase 6, Gulberg, Clifton"
  ),
  type: z
    .enum(["house", "apartment", "plot"])
    .optional()
    .describe("Type of property"),
});

export async function searchPropertiesHandler(
  input: z.infer<typeof searchPropertiesSchema>
) {
  const results = input.area
    ? searchByCityAndArea(input.city, input.area)
    : searchByCity(input.city);

  const filtered = input.type
    ? results.filter((p) => p.type === input.type)
    : results;

  if (filtered.length === 0) {
    return `No properties found in ${input.city}${input.area ? ` - ${input.area}` : ""}${input.type ? ` (${input.type})` : ""}.`;
  }

  const lines = filtered.map(
    (p) =>
      `[ID: ${p.id}] ${p.title}\n` +
      `  Price: PKR ${p.price_pkr.toLocaleString()}\n` +
      `  Size: ${p.size_sqft} sqft | Beds: ${p.bedrooms} | Baths: ${p.bathrooms}\n` +
      `  Area: ${p.area}, ${p.city}\n` +
      `  Listed: ${p.listed_date}`
  );

  return `Found ${filtered.length} properties in ${input.city}:\n\n${lines.join("\n\n")}`;
}