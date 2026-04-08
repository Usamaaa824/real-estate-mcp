# Pakistan Real Estate MCP Server

A specialized Model Context Protocol (MCP) server providing real-time access to Pakistani real estate market data, listings, and neighborhood statistics.

## What is MCP?
The Model Context Protocol (MCP) is an open standard that allows AI models, like Claude, to securely connect to local or remote data sources and tools. It enables AI to move beyond its training data and interact with your specific databases, APIs, and workflows in real-time.

---

## Features
This server exposes 5 powerful tools for interacting with real estate data:

1.  **`search_properties`**: Filter listings by city (Lahore, Karachi, Islamabad, Rawalpindi), area, and property type (house, apartment, plot).
2.  **`get_property_details`**: Fetch exhaustive information for a specific listing by its Property ID.
3.  **`filter_by_budget`**: Find properties in a chosen city within a specific price range in PKR (sorted by price).
4.  **`get_market_stats`**: Aggregate data for an entire city, including average prices, total listing counts, and price extremes.
5.  **`get_neighborhood_info`**: Look up local area descriptions and average price-per-sqft statistics for specific neighborhoods.

---

## Tech Stack
- **Language**: TypeScript
- **Protocol**: [Model Context Protocol (MCP) SDK](https://github.com/modelcontextprotocol/sdk)
- **Database**: SQLite
- **Driver**: `better-sqlite3`
- **Validation**: Zod + zod-to-json-schema (automatic JSON Schema conversion for MCP)

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- npm

### Installation
1. Clone the repository to your local machine.
2. Install dependencies:
   ```bash
   npm install
   ```

### Seeding the Database
Initialize the SQLite database with sample listings and neighborhood data:
```bash
npm run seed
```

### Building the Project
Compile the TypeScript source code into executable JavaScript:
```bash
npm run build
```

---

## Claude Desktop Setup

To use this server with Claude Desktop, add the following configuration to your `claude_desktop_config.json` file.

**Config File Location:**
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json` (or the MSIX path if applicable)
- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`

**Configuration Snippet:**
```json
{
  "mcpServers": {
    "real-estate-pakistan": {
      "command": "node",
      "args": [
        "C:/path/to/your/project/dist/index.js"
      ]
    }
  }
}
```
> [!IMPORTANT]
> Change the path in `args` to the absolute path where your project is located.

---

## Example Queries
Once connected, you can ask Claude questions in natural language:
1. *"Show me 3-bedroom houses in DHA Phase 6, Lahore under 6 Crore."*
2. *"What is the market average for apartments in Clifton, Karachi?"*
3. *"Which neighborhood in Islamabad has the highest price per square foot?"*
4. *"Find me the cheapest 5-marla plots currently available in Bahria Town Rawalpindi."*
5. *"Give me the full details for the property with ID 102."*
6. *"Tell me more about the Gulberg area in Lahore."*

---

## Demo
![Claude answering a real estate query](./assets/demo.png)

---


## Project Structure
```text
real-estate-mcp/
├── data/
│   └── real_estate.db       # SQLite database file
├── dist/                    # Compiled JavaScript files
├── src/
│   ├── index.ts             # Main server entry & tool registration
│   ├── database.ts          # SQLite connection and query logic
│   ├── seed.ts              # Database seeding script
│   └── tools/               # Individual tool handlers and logic
│       ├── search.ts
│       ├── details.ts
│       ├── filter.ts
│       ├── market.ts
│       └── neighborhood.ts
├── package.json             # Scripts and dependencies
└── tsconfig.json            # TypeScript configuration
```

---

## Why This Matters
MCP servers represent a new primitive in the AI ecosystem. Instead of building monolithic custom GPTs or narrow plugins, MCP allows for a **modular, interoperable bridge** between AI models and local data. By defining this real estate server via MCP, you empower any supported AI client to become an expert in the Pakistani property market instantly.
