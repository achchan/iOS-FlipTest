# Humanoid Robotics Market Dashboard

Interactive dashboard monitoring the humanoid robotics market as of August 2026.

## Features

- **Sortable company table** — 14 companies with status, valuation/market cap, 2026 manufacturing targets, and industrial partners
- **Ecosystem map** — compute, hardware OEM, and model/AI layer sectors
- **Milestone deals** — UBTech × Airbus, Foxconn × NVIDIA Houston deployment, Figure × BMW, and more
- **Market stats** — summary cards with key metrics

## Run locally

From the repository root:

```bash
npm run install:dashboard
npm run dev
```

Or from this directory:

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

### Troubleshooting

- **"command not found" / empty page:** Run `npm install` first — dependencies are not committed as `node_modules`.
- **Port in use:** Stop any existing Vite process, or run `npm run dev -- --port 5174`.
- **Blank screen:** Check the browser console; run `npm run build` to surface TypeScript errors.

## Build

```bash
npm run build
npm run preview
```
