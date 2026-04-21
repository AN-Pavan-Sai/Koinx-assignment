# KoinX — Tax Loss Harvesting Tool

A responsive React + TypeScript application for simulating crypto tax loss harvesting. Built as part of the KoinX Frontend Intern assignment.

## Live Demo

> Deploy to Vercel and add your link here.

## Screenshots

### Main View — Pre & After Harvesting Cards
The app shows side-by-side capital gains cards. The left card shows pre-harvesting gains from the API, and the right blue card updates in real-time as you select holdings.

### Holdings Table
Selectable table of all crypto holdings with short-term and long-term gains. Use checkboxes to include holdings in the harvest simulation.

## Features

-  **Pre Harvesting Card** — Displays STCG/LTCG profits, losses, and net from the Capital Gains API
-  **After Harvesting Card** — Updates in real-time as you select/deselect holdings
-  **Savings Banner** — Shows "You are going to save ₹X" when post-harvest gains < pre-harvest gains
-  **Holdings Table** — Sortable with coin logos, gain indicators (green/red), and balance info
-  **Select All / Deselect All** — Checkbox in table header for bulk selection
-  **View All** — Initially shows 5 rows; expands to all 26 holdings
-  **Collapsible Disclaimer Banner** — Info section with expand/collapse
-  **Skeleton Loaders** — Shimmer effect while APIs load
-  **Error State** — Graceful error handling with retry
-  **Fully Responsive** — Cards stack on mobile, table scrolls horizontally
-  **Accessible** — ARIA attributes, keyboard navigation, semantic HTML

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | Vanilla CSS with CSS Modules |
| State Management | React Context + useReducer |
| API Mocking | Promise-based with setTimeout delays |
| Font | Inter (Google Fonts) |
| Deployment | Vercel |

## Setup Instructions

### Prerequisites
- Node.js v18+ (tested on v22.11)
- npm v9+

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd koinx-project

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── api/
│   ├── holdings.ts          # Mock Holdings API (returns 26 holdings)
│   └── capitalGains.ts      # Mock Capital Gains API
├── components/
│   ├── Header/              # KoinX logo header
│   ├── DisclaimerBanner/    # Collapsible info banner
│   ├── CapitalGainsCards/   # Pre + After harvesting side-by-side
│   ├── HoldingsTable/       # Selectable holdings table
│   │   ├── HoldingsTable.tsx
│   │   └── HoldingRow.tsx
│   └── common/
│       └── ErrorState.tsx
├── context/
│   └── HarvestingContext.tsx  # Global state + business logic
├── types/
│   └── index.ts             # TypeScript interfaces
├── utils/
│   └── calculations.ts      # Tax computation helpers
├── App.tsx
├── App.module.css
├── index.css                # Global design tokens
└── main.tsx
```

## Business Logic

### Capital Gains Calculation

```
Net STCG = stcg.profits - stcg.losses
Net LTCG = ltcg.profits - ltcg.losses
Realised Capital Gains = Net STCG + Net LTCG
```

### After Harvesting Update

When a holding is selected:
- If `stcg.gain > 0` → add to `stcg.profits`
- If `stcg.gain < 0` → add `abs(gain)` to `stcg.losses`
- Same logic applies for `ltcg.gain`

### Savings Calculation

```
Savings = Pre-harvest Realised Gains - After-harvest Realised Gains
(Only displayed if Savings > 0)
```

## Assumptions

1. **Mock API data** — The Holdings API includes an additional BTC entry (not in the original list) to demonstrate the savings scenario more visually. All 26 original holdings from the spec are included.
2. **Currency formatting** — All values use Indian number formatting (₹ symbol, lakhs/crores style) via `Intl.NumberFormat('en-IN')`.
3. **Extremely small values** — Holdings with gains < 1e-6 are displayed in scientific notation to avoid showing ₹0.00 misleadingly.
4. **Dark mode** — Not implemented; the app uses the light mode as shown in the Figma design.
5. **Loading delay** — APIs are mocked with 600–800ms delays to demonstrate the loading skeleton UI.

## Deployment

This project is configured for zero-config deployment on Vercel:

```bash
npx vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.
