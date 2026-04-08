import { z } from "zod";
import { getNeighborhood, getNeighborhoodsByCity } from "../database.js";

export const getNeighborhoodInfoSchema = z.object({
  city: z.enum(["Lahore", "Karachi", "Islamabad", "Rawalpindi"]).describe(
    "City to get neighbourhood information for"
  ),
  neighborhood_name: z.string().optional().describe(
    "Specific neighbourhood name to get detailed info for"
  ),
});

export async function getNeighborhoodInfoHandler(
  input: z.infer<typeof getNeighborhoodInfoSchema>
) {
  if (input.neighborhood_name) {
    const neighborhood = getNeighborhood(input.neighborhood_name);
    if (!neighborhood) {
      return `No detailed information found for neighbourhood "${input.neighborhood_name}".`;
    }
    return (
      `Neighbourhood Detail: ${neighborhood.name} (${neighborhood.city})\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `Average Price/Sqft: PKR ${neighborhood.avg_price_sqft.toLocaleString()}\n` +
      `Description: ${neighborhood.description}`
    );
  } else {
    const neighborhoods = getNeighborhoodsByCity(input.city);
    if (neighborhoods.length === 0) {
      return `No neighbourhood information available for ${input.city}.`;
    }
    const list = neighborhoods
      .map((n) => `- ${n.name} (Avg PKR ${n.avg_price_sqft}/sqft)`)
      .join("\n");
    return `Neighbourhoods in ${input.city}:\n\n${list}\n\nUse neighborhood_name for more details.`;
  }
}
