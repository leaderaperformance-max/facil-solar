---
description: Comprehensive guide for building the SolarCommand dashboard, a B2B/B2C solar energy management tool.
---

# SolarCommand Dashboard Guide

This skill provides all necessary specifications to build the **SolarCommand** dashboard, a high-performance commercial and marketing management tool for a solar energy company.

## 1. Project Context & Purpose

**Goal:** Create a web dashboard for managing solar energy sales (B2B & B2C).
**Users:** Sales team (for tracking) and Directors (for analysis).
**Data:** Must support real data connection but init with realistic fictional data for demonstration.

---

## 2. Technical Stack

- **Framework**: React (with hooks: `useState`, `useMemo`)
- **Styling**: Tailwind CSS
  - **Theme**: Dark mode default (`zinc-950` background)
  - **Typography**: DM Sans (Google Fonts) - weights 300, 400, 500, 600, 700
- **Icons**: Lucide React
  - *Key Icons*: `TrendingUp`, `TrendingDown`, `Users`, `Target`, `DollarSign`, `Eye`, `MousePointer`, `Phone`, `FileText`, `CheckCircle`, `XCircle`, `Filter`, `ChevronDown`, `Info`, `Sun`, `Zap`, `BarChart3`, `Award`, `Calendar`, `ArrowRight`, `Minus`
- **Charts**: Recharts
  - Components: `BarChart`, `LineChart`, `AreaChart`, `PieChart`, `RadarChart`, `ResponsiveContainer`, `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip`, `Legend`, `Cell`, `PolarGrid`, `PolarAngleAxis`, `PolarRadiusAxis`

---

## 3. Design System & Aesthetics

### Visual Theme
- **Background**: `zinc-950` (Deep black/zinc)
- **Surfaces (Cards)**: `zinc-900/50` with border `zinc-800/50`, `rounded-xl`
- **Primary Color**: **Amber** (Solar energy theme)
  - Used for highlights, active states, key metrics.
- **Support Palette**:
  - **Emerald/Green**: Positive trends, sales, won deals
  - **Rose/Red**: Negative trends, lost deals, costs
  - **Blue**: Neutral data, information
  - **Violet**: Pipeline, specialized metrics
  - **Orange**: Intermediate states (proposals)
- **Text Hierarchy**:
  - Values: `white` `font-bold`
  - Secondary/Body: `zinc-300`
  - Labels: `zinc-400`
  - Support/Micro: `zinc-500`

### Component Patterns

#### KPI Cards
- **Structure**:
  - Header: Icon + Label (uppercase, tracking-wider, `text-xs`)
  - Body: Main Value (`text-2xl font-bold text-white`)
  - Footer: Subtext + Trend Indicator (Arrow Up/Down with %)
  - Interactive: Hover tooltip (Info icon top-right)
- **Style**:
  - Subtle Gradient Background: `from-{color}-500/10 to-{color}-600/5`
  - Border: `border-{color}-500/20`

#### Section Headers
- **Layout**: Icon in container (`bg-amber-500/10`, `rounded-lg`, border amber) + Title (`text-lg font-bold`) + Optional Subtitle.

---

## 4. Navigation Structure

### Sticky Header (`top-0`)
- **Brand**: Sun icon (gradient amber->orange) + "SolarCommand" (Command in amber-400).
- **Context**: Subtitle "Dashboard Comercial & Marketing".
- **Controls**:
  - "Legendas" Toggle: Activates explanatory panels across the dashboard.
  - "Demo Mode" Indicator.

### Filters Bar
- **Style**: Pill-shaped buttons (`rounded-full`), active=amber, inactive=zinc.
- **Groups** (separated by vertical dividers):
  1. **Period**: "Todos" + last 5 months individual.
  2. **Client Type**: "Todos", "B2B", "B2C".
  3. **Sales Rep**: "Todos" + list of names.
  4. **Source**: "Todas", "Google Ads", "Meta Ads", "Indicação", "Orgânico", "Parceiros".

### Main Tabs
- **Style**: Bottom of header. Active (`bg-zinc-800/50`, `text-amber-400`).
1. **Visão Geral** (`BarChart3`)
2. **Funil & Canais** (`Filter`)
3. **Equipe Comercial** (`Users`)
4. **Marketing** (`Eye`)

---

## 5. Dashboard Views (Tabs)

### Tab 1: Visão Geral (Overview)

#### KPI Grid (Top)
1.  **Total Leads** (Amber): Total count. Tooltip: Capture total.
2.  **Orçamentos** (Orange): Sent proposals. Sub: % of leads.
3.  **Vendas** (Green): Closed deals. Sub: Win Rate %.
4.  **Faturamento** (Green): Revenue (e.g., R$ 1.2M). Sub: Avg Ticket.
5.  **CAC** (Blue): Cost of Acquisition. Sub: CPL (Cost per Lead).
6.  **ROI** (Purple): Return on Investment %. Sub: Total Invested.

#### Explanatory Legends Panel (Conditional)
- Shows benchmarks if "Legendas" toggle is ON.
- e.g., "Win Rate > 30% is excellent", "ROI > 500% is good".

#### Evolution Charts
1.  **Monthly Evolution** (`AreaChart`): Stacked areas for Leads (Amber), Proposals (Orange), Sales (Green).
2.  **Revenue vs Investment** (`BarChart`): Side-by-side bars. Green (Revenue) vs Red (Invest).

#### Secondary KPIs
1.  **kWp Vendidos** (Amber, Zap icon)
2.  **Ciclo Médio** (Blue, Calendar icon) - Days
3.  **Perdidos** (Red, XCircle) - Count & %
4.  **Em Negociação** (Purple, Phone) - Pipeline value

#### B2B vs B2C Comparison
- Two cards side-by-side.
- **B2B**: Blue theme. Shows Sales, Revenue, Ticket, Conversion.
- **B2C**: Amber theme. Same metrics.

---

### Tab 2: Funil & Canais (Funnel & Channels)

#### Sales Funnel
- **Visual**: Custom horizontal bars (Do NOT use Recharts Funnel).
- **Stages**:
  1.  Lead (Amber)
  2.  Qualificado (Orange)
  3.  Orçamento (Red)
  4.  Negociação (Violet)
  5.  Fechado (Green)
- **Features**: Conversion rates between steps, drop-off visualization.

#### Channel Performance
- **Left**: `PieChart` (Donut) with fixed channel colors.
  - Google Ads (#4285F4), Meta Ads (#0668E1), Indicação (#22c55e), Orgânico (#f59e0b), Parceiros (#8b5cf6).
- **Right**: Detailed list with Lead Count, Sales Count, Conversion Rate, Revenue per channel.

---

### Tab 3: Equipe Comercial (Sales Team)

#### Performance Table
- Columns: Avatar, Name (Top performer highlighted), Leads, Proposals, Sales, Win Rate (Color coded), Revenue, Ticket, Cycle, Goal Progress (Bar), Pipeline.
- Interactive: Click row to see individual details.

#### Competency Radar (`RadarChart`)
- Dimensions: Volume Leads, Revenue, Conversion Rate, Sales Count, Ticket Avg.
- Comparison: Multi-colored lines for selected/all reps.

#### Rankings
- Top 3 cards for: Revenue, Win Rate, Ticket Average.

#### Individual View (Drill-down)
- Header: Big Avatar + Name + Monthly Goal.
- 4 KPIs: Leads, Sales (Win Rate), Revenue (% Goal), Pipeline (Ticket).
- Charts: Monthly vs Goal (`BarChart`), Stage Distribution (`PieChart`).
- History Table: Monthly breakdown.

---

### Tab 4: Marketing

#### KPIs
1.  **Investimento Total** (Red): Google + Meta.
2.  **Impressões** (Blue): View count. Sub: CTR.
3.  **Cliques** (Amber): Count. Sub: CPC.
4.  **Leads Mídia Paga** (Green): Count. Sub: CPL.

#### Charts
1.  **Investment by Channel** (`BarChart`): Google vs Meta.
2.  **Leads by Channel** (`LineChart`): Evolution over time.

#### Detailed Table
- Breakdown by Month for Google Ads vs Meta Ads (Invest, Clicks, Leads, CPL).

---

## 6. Behavior & Logic Requirements

- **Filtering**:
  - All filters (Period, Type, Rep, Source) must combine logic.
  - Marketing data mainly affected by Period filter.
- **Calculations**: Use `useMemo` for all aggregations to ensure performance.
- **Responsiveness**:
  - Mobile (375px) -> stacked layouts.
  - Desktop (1400px+) -> grid layouts.
  - Charts must use `ResponsiveContainer`.
- **Tooltips**: Custom styled tooltips for all charts (Dark bg, colored indicators).

## 7. Data Simulation (Mock Data)
- **Period**: 5 Months (e.g., Sep/25 to Jan/26).
- **Reps**: 5 defined reps (Rafael, Camila, Bruno, Juliana, Lucas).
- **Leads Generation**: 55-100/month, growing trend.
- **Channels**: Mix of Ads (60%), Indication (20%), Organic (13%), Partners (7%).
- **Market**: ~35% B2B (High Ticket 85k-250k), ~65% B2C (Low Ticket 22k-60k).
- **Conversion Math**: Lead -> 16% Qual -> 22% Prop -> 18% Neg -> 14% Win.
