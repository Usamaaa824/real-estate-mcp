import Database, { Database as DatabaseType } from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, "../data/real_estate.db");

// ── Types ──────────────────────────────────────────────────────────────

export interface Property {
  id: number;
  title: string;
  city: string;
  area: string;
  price_pkr: number;
  bedrooms: number;
  bathrooms: number;
  size_sqft: number;
  type: "house" | "apartment" | "plot";
  description: string;
  listed_date: string;
}

export interface Neighborhood {
  id: number;
  name: string;
  city: string;
  avg_price_sqft: number;
  description: string;
}

export interface MarketStat {
  city: string;
  total_listings: number;
  avg_price: number;
  avg_price_sqft: number;
  cheapest: number;
  most_expensive: number;
}

let db: DatabaseType;

export function initDb() {
  if (db) return;
  db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS properties (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      title        TEXT NOT NULL,
      city         TEXT NOT NULL,
      area         TEXT NOT NULL,
      price_pkr    INTEGER NOT NULL,
      bedrooms     INTEGER NOT NULL,
      bathrooms    INTEGER NOT NULL,
      size_sqft    INTEGER NOT NULL,
      type         TEXT NOT NULL CHECK(type IN ('house','apartment','plot')),
      description  TEXT NOT NULL,
      listed_date  TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS neighborhoods (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      name            TEXT NOT NULL,
      city            TEXT NOT NULL,
      avg_price_sqft  INTEGER NOT NULL,
      description     TEXT NOT NULL
    );
  `);
}

// ── Query functions ────────────────────────────────────────────────────

export function getAllProperties(): Property[] {
  return db.prepare("SELECT * FROM properties").all() as Property[];
}

export function searchByCity(city: string): Property[] {
  return db
    .prepare("SELECT * FROM properties WHERE LOWER(city) = LOWER(?)")
    .all(city) as Property[];
}

export function searchByCityAndArea(city: string, area: string): Property[] {
  return db
    .prepare(
      "SELECT * FROM properties WHERE LOWER(city) = LOWER(?) AND LOWER(area) = LOWER(?)"
    )
    .all(city, area) as Property[];
}

export function filterByBudget(
  city: string,
  minPrice: number,
  maxPrice: number
): Property[] {
  return db
    .prepare(
      `SELECT * FROM properties 
       WHERE LOWER(city) = LOWER(?) 
       AND price_pkr BETWEEN ? AND ?
       ORDER BY price_pkr ASC`
    )
    .all(city, minPrice, maxPrice) as Property[];
}

export function getById(id: number): Property | undefined {
  return db
    .prepare("SELECT * FROM properties WHERE id = ?")
    .get(id) as Property | undefined;
}

export function getMarketStats(city: string): MarketStat | undefined {
  return db
    .prepare(
      `SELECT 
        city,
        COUNT(*) as total_listings,
        ROUND(AVG(price_pkr)) as avg_price,
        ROUND(AVG(CAST(price_pkr AS REAL) / size_sqft)) as avg_price_sqft,
        MIN(price_pkr) as cheapest,
        MAX(price_pkr) as most_expensive
      FROM properties
      WHERE LOWER(city) = LOWER(?)`
    )
    .get(city) as MarketStat | undefined;
}

export function getNeighborhood(name: string): Neighborhood | undefined {
  return db
    .prepare("SELECT * FROM neighborhoods WHERE LOWER(name) = LOWER(?)")
    .get(name) as Neighborhood | undefined;
}

export function getNeighborhoodsByCity(city: string): Neighborhood[] {
  return db
    .prepare("SELECT * FROM neighborhoods WHERE LOWER(city) = LOWER(?)")
    .all(city) as Neighborhood[];
}

export function getPropertiesCount(): number {
  const result = db
    .prepare("SELECT COUNT(*) as count FROM properties")
    .get() as { count: number };
  return result.count;
}

export { db };