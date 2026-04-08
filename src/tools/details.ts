import { z } from "zod";
import { getById } from "../database.js";

export const getPropertyDetailsSchema = z.object({
  property_id: z.number().describe("The ID of the property to fetch"),
});

export async function getPropertyDetailsHandler(
  input: z.infer<typeof getPropertyDetailsSchema>
) {
  const p = getById(input.property_id);

  if (!p) {
    return `No property found with ID ${input.property_id}.`;
  }

  return (
    `Property Details — ID ${p.id}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `Title:       ${p.title}\n` +
    `Type:        ${p.type}\n` +
    `City:        ${p.city}\n` +
    `Area:        ${p.area}\n` +
    `Price:       PKR ${p.price_pkr.toLocaleString()}\n` +
    `Size:        ${p.size_sqft} sqft\n` +
    `Bedrooms:    ${p.bedrooms}\n` +
    `Bathrooms:   ${p.bathrooms}\n` +
    `Listed:      ${p.listed_date}\n\n` +
    `Description:\n${p.description}`
  );
}