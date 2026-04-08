import { db, initDb, getPropertiesCount } from "./database.js";

function seed() {
  initDb();
  const existing = getPropertiesCount();
  if (existing > 0) {
    console.log(`Database already has ${existing} properties. Skipping seed.`);
    return;
  }

  console.log("Seeding database with Pakistan real estate listings...");

  // ── Properties ───────────────────────────────────────────────────────

  const insertProperty = db.prepare(`
    INSERT INTO properties 
      (title, city, area, price_pkr, bedrooms, bathrooms, size_sqft, type, description, listed_date)
    VALUES 
      (@title, @city, @area, @price_pkr, @bedrooms, @bathrooms, @size_sqft, @type, @description, @listed_date)
  `);

  const properties = [
    // Lahore - DHA
    {
      title: "5 Marla Modern House in DHA Phase 6",
      city: "Lahore",
      area: "DHA Phase 6",
      price_pkr: 18500000,
      bedrooms: 3,
      bathrooms: 3,
      size_sqft: 1125,
      type: "house",
      description: "Beautiful corner house with marble flooring, modular kitchen, and garage. Ideal for small families. Close to main boulevard.",
      listed_date: "2024-11-10",
    },
    {
      title: "10 Marla House in DHA Phase 5",
      city: "Lahore",
      area: "DHA Phase 5",
      price_pkr: 38000000,
      bedrooms: 4,
      bathrooms: 4,
      size_sqft: 2250,
      type: "house",
      description: "Spacious house with American kitchen, solar panels, and landscaped lawn. Prime location near commercial market.",
      listed_date: "2024-10-22",
    },
    {
      title: "1 Kanal Bungalow DHA Phase 4",
      city: "Lahore",
      area: "DHA Phase 4",
      price_pkr: 85000000,
      bedrooms: 5,
      bathrooms: 6,
      size_sqft: 4500,
      type: "house",
      description: "Luxurious corner kanal with basement, swimming pool, and servant quarters. Double road facing, fully renovated.",
      listed_date: "2024-09-15",
    },
    // Lahore - Gulberg
    {
      title: "2 Bed Apartment in Gulberg III",
      city: "Lahore",
      area: "Gulberg III",
      price_pkr: 12000000,
      bedrooms: 2,
      bathrooms: 2,
      size_sqft: 900,
      type: "apartment",
      description: "4th floor apartment with city view, 24/7 security, and backup generator. Walking distance from MM Alam Road.",
      listed_date: "2024-11-01",
    },
    {
      title: "3 Bed Apartment Gulberg II",
      city: "Lahore",
      area: "Gulberg II",
      price_pkr: 22000000,
      bedrooms: 3,
      bathrooms: 3,
      size_sqft: 1600,
      type: "apartment",
      description: "High-rise apartment with gym, rooftop garden, and covered parking. Premium finishes throughout.",
      listed_date: "2024-10-05",
    },
    // Lahore - Bahria Town
    {
      title: "5 Marla House Bahria Town Sector C",
      city: "Lahore",
      area: "Bahria Town",
      price_pkr: 14500000,
      bedrooms: 3,
      bathrooms: 3,
      size_sqft: 1125,
      type: "house",
      description: "Well maintained house in gated community with parks, mosque, and 24/7 security. Good rental yield.",
      listed_date: "2024-11-18",
    },
    {
      title: "8 Marla House Bahria Town Sector E",
      city: "Lahore",
      area: "Bahria Town",
      price_pkr: 23000000,
      bedrooms: 4,
      bathrooms: 4,
      size_sqft: 1800,
      type: "house",
      description: "Corner plot house with extra land, gas available, and near grand mosque. Family-friendly street.",
      listed_date: "2024-09-30",
    },
    // Lahore - Johar Town
    {
      title: "5 Marla House Johar Town Phase 2",
      city: "Lahore",
      area: "Johar Town",
      price_pkr: 11000000,
      bedrooms: 3,
      bathrooms: 2,
      size_sqft: 1125,
      type: "house",
      description: "Affordable house near Emporium Mall, all utilities available. Good for investment and rental income.",
      listed_date: "2024-10-14",
    },

    // Karachi - DHA
    {
      title: "200 Sqyd House DHA Phase 6 Karachi",
      city: "Karachi",
      area: "DHA Phase 6",
      price_pkr: 55000000,
      bedrooms: 4,
      bathrooms: 4,
      size_sqft: 2000,
      type: "house",
      description: "Double storey bungalow with rooftop terrace, modern kitchen, and car porch. Quiet residential street.",
      listed_date: "2024-11-05",
    },
    {
      title: "120 Sqyd Apartment DHA Phase 8",
      city: "Karachi",
      area: "DHA Phase 8",
      price_pkr: 28000000,
      bedrooms: 3,
      bathrooms: 3,
      size_sqft: 1300,
      type: "apartment",
      description: "Brand new apartment with sea breeze, backup generator, and basement parking. 10 mins from beach.",
      listed_date: "2024-10-28",
    },
    // Karachi - Clifton
    {
      title: "3 Bed Luxury Flat Clifton Block 4",
      city: "Karachi",
      area: "Clifton",
      price_pkr: 35000000,
      bedrooms: 3,
      bathrooms: 3,
      size_sqft: 2100,
      type: "apartment",
      description: "High-rise flat with sea view, concierge service, rooftop pool. Premium location near diplomatic enclave.",
      listed_date: "2024-09-20",
    },
    {
      title: "4 Bed Penthouse Clifton Block 2",
      city: "Karachi",
      area: "Clifton",
      price_pkr: 95000000,
      bedrooms: 4,
      bathrooms: 5,
      size_sqft: 4500,
      type: "apartment",
      description: "Exceptional penthouse with 360 degree city and sea views. Private terrace, smart home automation.",
      listed_date: "2024-08-10",
    },
    // Karachi - Gulshan
    {
      title: "5 Room House Gulshan-e-Iqbal Block 13",
      city: "Karachi",
      area: "Gulshan-e-Iqbal",
      price_pkr: 19000000,
      bedrooms: 4,
      bathrooms: 3,
      size_sqft: 1800,
      type: "house",
      description: "Ground plus one house in busy residential area. Close to University Road, all amenities nearby.",
      listed_date: "2024-11-12",
    },

    // Islamabad - F-sectors
    {
      title: "1 Kanal House F-7/2 Islamabad",
      city: "Islamabad",
      area: "F-7",
      price_pkr: 120000000,
      bedrooms: 5,
      bathrooms: 5,
      size_sqft: 4500,
      type: "house",
      description: "Prime F-7 location with mature trees, servant quarters, and large lawn. Walking distance from Jinnah Super Market.",
      listed_date: "2024-10-01",
    },
    {
      title: "10 Marla House F-10/3 Islamabad",
      city: "Islamabad",
      area: "F-10",
      price_pkr: 65000000,
      bedrooms: 4,
      bathrooms: 4,
      size_sqft: 2250,
      type: "house",
      description: "Well built house in peaceful F-10 sector. Near Shifa Hospital and F-10 Markaz. Gas and electricity available.",
      listed_date: "2024-09-25",
    },
    // Islamabad - Bahria Town
    {
      title: "8 Marla House Bahria Town Phase 4 Islamabad",
      city: "Islamabad",
      area: "Bahria Town Phase 4",
      price_pkr: 32000000,
      bedrooms: 4,
      bathrooms: 3,
      size_sqft: 1800,
      type: "house",
      description: "Gated community with 24/7 security, underground electrification, and beautiful parks. Near expressway.",
      listed_date: "2024-11-08",
    },
    {
      title: "2 Bed Apartment Bahria Town Phase 7",
      city: "Islamabad",
      area: "Bahria Town Phase 7",
      price_pkr: 9500000,
      bedrooms: 2,
      bathrooms: 2,
      size_sqft: 850,
      type: "apartment",
      description: "Investor-friendly apartment with rental income potential. Near commercial hub, parking available.",
      listed_date: "2024-10-17",
    },
    // Islamabad - E-11
    {
      title: "10 Marla House E-11/4 Islamabad",
      city: "Islamabad",
      area: "E-11",
      price_pkr: 72000000,
      bedrooms: 5,
      bathrooms: 4,
      size_sqft: 2250,
      type: "house",
      description: "Newer sector with wide roads, near NUST and Margalla Hills. Excellent investment area with rising prices.",
      listed_date: "2024-08-30",
    },

    // Rawalpindi - Bahria Town
    {
      title: "5 Marla House Bahria Town Rawalpindi",
      city: "Rawalpindi",
      area: "Bahria Town",
      price_pkr: 13000000,
      bedrooms: 3,
      bathrooms: 3,
      size_sqft: 1125,
      type: "house",
      description: "Affordable family home in Rawalpindi's largest gated community. Near Bahria Town Commercial and schools.",
      listed_date: "2024-11-15",
    },
    {
      title: "10 Marla House Bahria Town Phase 8",
      city: "Rawalpindi",
      area: "Bahria Town Phase 8",
      price_pkr: 24000000,
      bedrooms: 4,
      bathrooms: 4,
      size_sqft: 2250,
      type: "house",
      description: "Double storey house with gas connection, near Bahria Auditorium. Perfect for families relocating from Islamabad.",
      listed_date: "2024-10-10",
    },
    // Rawalpindi - Saddar
    {
      title: "3 Bed Apartment Saddar Rawalpindi",
      city: "Rawalpindi",
      area: "Saddar",
      price_pkr: 8500000,
      bedrooms: 3,
      bathrooms: 2,
      size_sqft: 1100,
      type: "apartment",
      description: "Central location near Rawalpindi Railway Station and commercial district. Good rental demand.",
      listed_date: "2024-09-05",
    },

    // Plots
    {
      title: "5 Marla Plot DHA Phase 9 Lahore",
      city: "Lahore",
      area: "DHA Phase 9",
      price_pkr: 9500000,
      bedrooms: 0,
      bathrooms: 0,
      size_sqft: 1125,
      type: "plot",
      description: "Possession plot in developing phase. Balloted and all dues clear. Ideal for construction investment.",
      listed_date: "2024-11-20",
    },
    {
      title: "1 Kanal Plot Bahria Town Islamabad Phase 8",
      city: "Islamabad",
      area: "Bahria Town Phase 8",
      price_pkr: 18000000,
      bedrooms: 0,
      bathrooms: 0,
      size_sqft: 4500,
      type: "plot",
      description: "Corner kanal plot on 40 foot road. All utility connections available. Possession in hand.",
      listed_date: "2024-10-25",
    },
    {
      title: "200 Sqyd Plot DHA Phase 8 Karachi",
      city: "Karachi",
      area: "DHA Phase 8",
      price_pkr: 16000000,
      bedrooms: 0,
      bathrooms: 0,
      size_sqft: 2000,
      type: "plot",
      description: "Residential plot with all NOCs clear. Direct sale from owner. Good for immediate construction.",
      listed_date: "2024-09-12",
    },
  ];

  const insertMany = db.transaction((rows: typeof properties) => {
    for (const row of rows) {
      insertProperty.run(row);
    }
  });

  insertMany(properties);

  // ── Neighborhoods ────────────────────────────────────────────────────

  const insertNeighborhood = db.prepare(`
    INSERT INTO neighborhoods (name, city, avg_price_sqft, description)
    VALUES (@name, @city, @avg_price_sqft, @description)
  `);

  const neighborhoods = [
    {
      name: "DHA Phase 6",
      city: "Lahore",
      avg_price_sqft: 16500,
      description: "One of Lahore's most prestigious gated communities. Wide roads, underground utilities, excellent security, and proximity to Packages Mall. High rental demand from expats and corporate tenants.",
    },
    {
      name: "DHA Phase 5",
      city: "Lahore",
      avg_price_sqft: 18000,
      description: "Mature, fully developed sector with tree-lined streets. Commercial area on main boulevard. Top schools and hospitals within 10 minutes.",
    },
    {
      name: "Gulberg III",
      city: "Lahore",
      avg_price_sqft: 14000,
      description: "Lahore's commercial and social hub. MM Alam Road restaurants, Liberty Market, and major bank offices. Best for apartment rental investment.",
    },
    {
      name: "Bahria Town",
      city: "Lahore",
      avg_price_sqft: 12500,
      description: "Asia's largest private housing society. Fully gated with parks, mosques, schools, and hospitals inside. Strong rental yield for small houses.",
    },
    {
      name: "Johar Town",
      city: "Lahore",
      avg_price_sqft: 9800,
      description: "Affordable, well-connected area near Emporium Mall and Canal Road. Popular with young families and working professionals.",
    },
    {
      name: "DHA Phase 6",
      city: "Karachi",
      avg_price_sqft: 27500,
      description: "Karachi's premium residential belt. Close to beach, Sea View, and Zamzama commercial area. High demand from corporate executives.",
    },
    {
      name: "Clifton",
      city: "Karachi",
      avg_price_sqft: 32000,
      description: "Karachi's most elite address. Diplomatic enclave, sea-facing apartments, and luxury dining. Home to embassies and senior government officials.",
    },
    {
      name: "Gulshan-e-Iqbal",
      city: "Karachi",
      avg_price_sqft: 10500,
      description: "One of Karachi's largest middle-class residential areas. Near University Road, good transport links, and established markets.",
    },
    {
      name: "F-7",
      city: "Islamabad",
      avg_price_sqft: 28000,
      description: "Islamabad's most coveted sector. Walking distance from Jinnah Super, embassies, and Margalla Hills. Extremely limited supply, prices rising steadily.",
    },
    {
      name: "F-10",
      city: "Islamabad",
      avg_price_sqft: 29000,
      description: "Premium sector near Shifa International Hospital and F-10 Markaz. Mature trees, wide roads. Strong preference from medical professionals.",
    },
    {
      name: "E-11",
      city: "Islamabad",
      avg_price_sqft: 32000,
      description: "Newer, rapidly developing sector near NUST University. Wide roads, modern infrastructure, and rising property values make it ideal for long-term investment.",
    },
    {
      name: "Bahria Town",
      city: "Rawalpindi",
      avg_price_sqft: 11500,
      description: "Rawalpindi's most popular gated community. Connected to Islamabad via expressway. Strong demand from CDA employees and Islamabad spillover buyers.",
    },
  ];

  for (const n of neighborhoods) {
    insertNeighborhood.run(n);
  }

  console.log(`Done! Seeded ${properties.length} properties and ${neighborhoods.length} neighborhoods.`);
}

seed();