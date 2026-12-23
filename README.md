# DuctlessSizer

Calculate exact ACCA Manual J mini-split BTU capacity, cold-climate hyper-heat floor, and 5-year SEER2 kWh cost across 10 verified 2026 ductless units.

**Live Web App:** [https://ductlesssizer.com/](https://ductlesssizer.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://ductlesssizer.com/mcp` (server card: `https://ductlesssizer.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://ductlesssizer.com/
