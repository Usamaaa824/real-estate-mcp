import { z } from "zod";
import { getMarketStats } from "../database.js";

export const getMarketStatsSchema = z.object({
  city: z.enum(["Lahore", "Karachi", "Islamabad", "Rawalpindi"]).describe(
    "City to get market statistics for"
  ),
});

export async function getMarketStatsHandler(
  input: z.infer<typeof getMarketStatsSchema>
) {
  const stats = getMarketStats(input.city);

  if (!stats || stats.total_listings === 0) {
    return `No market data available for ${input.city}.`;
  }

  return (
    `Market Statistics — ${input.city}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
    `Total Listings:      ${stats.total_listings}\n` +
    `Average Price:       PKR ${Number(stats.avg_price).toLocaleString()}\n` +
    `Avg Price per Sqft:  PKR ${Number(stats.avg_price_sqft).toLocaleString()}\n` +
    `Cheapest Listing:    PKR ${Number(stats.cheapest).toLocaleString()}\n` +
    `Most Expensive:      PKR ${Number(stats.most_expensive).toLocaleString()}`
  );
}