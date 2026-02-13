---
description: Comprehensive data models, metrics, and analysis guide for the SolarCommand dashboard (B2B/B2C Solar Energy).
---

# SolarCommand Data & Metrics Guide

This skill details the data structures, metric calculations, and analysis methodologies for the SolarCommand dashboard. Use this guide to implement data processing logic, database schemas, and analytical features.

## PART 1: REQUIRED DATA (INPUTS)

To enable real analysis, the following data entities must be collected and maintained.

### 1.1 — Sales Team (Sellers)

Fixed data for each sales representative.

| Field | Type | Example | Description |
|-------|------|---------|-----------|
| `id` | Unique Number | `1` | Seller Identifier |
| `name` | Text | `Rafael Lima` | Full Name |
| `initials` | Text (2 chars) | `RL` | Avatar Initials |
| `monthly_goal` | Currency (R$) | `180000` | Individual monthly revenue goal |
| `active` | Boolean | `true` | Active status |
| `hire_date` | Date | `2024-03-15` | Date joined team |

**Notes:**
- **Scope:** Includes all active closers. SDRs included only if they close deals.
- **Goals:** Set individually, reviewed periodically. Represents closed contract value.

### 1.2 — Leads (Contacts/Opportunities)

The core entity for analysis. Each lead represents a potential deal.

| Field | Type | Example | Description |
|-------|------|---------|-----------|
| `id` | Unique Number | `1247` | Lead Identifier |
| `entry_date` | Date | `2025-11-03` | First contact date |
| `month_ref` | Text (YYYY-MM) | `2025-11` | Cohort month |
| `seller_id` | Number | `1` | Responsible Seller ID |
| `source` | Enum | `Google Ads` | Origin Channel |
| `client_type` | Enum | `B2B` / `B2C` | Business or Residential |
| `proposal_value` | Currency (R$) | `45000` | Quoted value |
| `current_stage` | Enum | `Negotiation` | Sales Funnel Stage |
| `is_won` | Boolean | `false` | Contract signed? |
| `closing_date` | Date | `2025-11-22` | Date of sale (if won) |
| `lost_reason` | Text | `Price` | Reason for loss (if lost) |
| `kwp` | Decimal | `8.5` | System capacity (kWp) |
| `lead_name` | Text | `João da Silva` | Contact Name |
| `company_name` | Text | `Supermercado ABC` | Company Name (B2B only) |
| `city` | Text | `Santarém` | Location |
| `phone` | Text | `(93) 99999-0000` | Contact |

#### Fixed Options: Source
- `Google Ads`
- `Meta Ads` (Facebook/Instagram)
- `Indication` (Referral)
- `Organic` (SEO, Social, Direct)
- `Partners` (Integrators, Architects)

#### Fixed Options: Current Stage (Funnel Order)
1.  **Lead**: First contact, unqualified.
2.  **Qualified**: Interest confirmed, fit verified.
3.  **Proposal Sent**: Quote presented.
4.  **Negotiation**: Terms discussion.
5.  **Closed**: Deal won (`is_won = true`).
6.  **Lost**: Deal lost (requires `lost_reason`).

**Logic Rules:**
- Stage progression is typically forward-only (except to Lost).
- `proposal_value` required from stage "Proposal Sent" onwards.
- `kwp` required upon technical sizing.
- `lost_reason` mandatory if stage is "Lost".

### 1.3 — Marketing Data (Paid Media)

Monthly aggregated data from ad platforms.

| Field | Type | Example | Description |
|-------|------|---------|-----------|
| `month_ref` | Text (YYYY-MM) | `2025-11` | Reference Month |
| `channel` | Enum | `Google Ads` | Ad Platform |
| `investment` | Currency (R$) | `10500.00` | Total Spend |
| `impressions` | Integer | `52000` | Ad Views |
| `clicks` | Integer | `2100` | Ad Clicks |
| `leads_generated` | Integer | `35` | Leads attributed to channel |

**Channels:** `Google Ads` (Search/Display/YouTube), `Meta Ads` (FB/Insta).

### 1.4 — General Config & Goals

| Field | Type | Example | Description |
|-------|------|---------|-----------|
| `company_revenue_goal` | Currency | `780000` | Monthly Company Target |
| `sales_qty_goal` | Number | `25` | Target Deal Count |
| `leads_qty_goal` | Number | `100` | Target Lead Volume |
| `target_win_rate` | Percent | `25%` | Target Conversion |
| `max_cac` | Currency | `3000` | Max Acceptable CAC |
| `target_cycle_days` | Number | `20` | Target Sales Cycle |

---

## PART 2: METRICS — CALCULATION & ANALYSIS

### 2.1 — General Sales Metrics

| Metric | Formula / Logic | Analysis & Benchmarks |
|--------|----------------|-----------------------|
| **Total Leads** | Count all leads in period. | **Benchmark**: 80-120/mo for team of 5. <br> **Alert**: <15 leads/seller/mo = weak funnel. |
| **Leads by Type** | Count by `client_type` (B2B/B2C). | **Context**: Solar usually 60-70% B2C (vol) but 50/50 Revenue. |
| **Proposals Sent** | Count leads where `stage` ≥ Proposal. | **Target**: >40% of leads should get proposals. |
| **Sales Closed** | Count leads where `is_won = true`. | **Benchmark**: 12-20 sales/mo (from 100 leads). |
| **Revenue** | Sum `proposal_value` of won leads. | **Context**: Key metric. Compare vs Goal. |
| **Avg Ticket** | Revenue / Sales Closed. | **B2C**: 25k-60k. <br> **B2B**: 80k-500k. |
| **Win Rate** | (Sales / Proposals) × 100. | **Benchmark**: 20-30% Good. >35% Excellent. <15% Alert. |
| **Avg Cycle** | Avg(`closing_date` - `entry_date`). | **B2C**: 15-25 days. <br> **B2B**: 30-60 days. |
| **Pipeline** | Sum `proposal_value` of open leads. | **Target**: 3x-4x remaining monthly goal. |
| **Total kWp** | Sum `kwp` of won leads. | **Capacity**: Installs/mo planning (approx 80-120kWp/team). |

### 2.2 — Funnel Metrics

#### Conversion Rates (Stage Efficiency)
1.  **Lead → Qualified** (Ideal: 60-80%): Low = Bad marketing targeting or slow response.
2.  **Qualified → Proposal** (Ideal: 70-85%): Low = Process bottleneck or slow technical visit.
3.  **Proposal → Negotiation** (Ideal: 50-70%): Low = Uncompetitive price/proposal.
4.  **Negotiation → Closed** (Ideal: 30-50%): Low = Closing skills or objection handling issue.

#### Global Conversion
- **Lead → Sale**: (Sales / Total Leads) × 100.
- **Benchmark**: 10-20% is good. <8% is systemic failure.

### 2.3 — Marketing Metrics

| Metric | Formula | Analysis |
|--------|---------|----------|
| **Total Investment** | Sum `investment`. | Monitor trend vs Revenue growth. |
| **CTR** | (Clicks / Impressions) × 100. | **Google**: 3-8%. **Meta**: 0.8-2%. <br> Alert if Google CTR < 1%. |
| **CPC** | Investment / Clicks. | **Google**: R$ 3-10. **Meta**: R$ 0.50-3.00. |
| **CPL** | Investment / Leads. | **Google**: R$ 40-120. **Meta**: R$ 15-60. <br> *Critical Metric*. |
| **CAC** | Total Mkt Invest / Total Sales. | **Target**: Max 10-15% of Ticket. <br> **B2C**: R$ 800-3k. **B2B**: R$ 2k-8k. |
| **ROI (Mkt)** | ((Rev - Invest) / Invest) × 100. | **Target**: >500%. Solar margins are tight, requires high Mkt ROI. |

### 2.4 — Channel Metrics

Analyze Leads, Sales, Conversion %, and Revenue **per Channel**.
- **Efficiency**: Lowest Cost Per Sale (Invest / Sales).
- **Volume**: Highest Lead Generation.
- **Quality**: Highest Conversion Rate.

### 2.5 — Seller Performance Metrics

- **Win Rate**: (Seller Sales / Seller Proposals). *Key skill indicator*.
- **Goal Achievement**: (Seller Rev / Seller Goal) %. Color code: Green ≥100%, Yellow 75-99%, Red <75%.
- **Avg Ticket**: High ticket = B2B focus/upsell. Low ticket = discount/small systems.
- **Cycle**: Long cycle = poor follow-up or complex deals.
- **Radar Analysis**: Compare Volume, Revenue, Conversion, Count, Ticket normalized (0-100).

---

## PART 3: ANALYSIS MODEL (HOW TO READ)

### 3.1 — Overview (Quick Check)
1.  **Revenue vs Goal**: On track?
2.  **Win Rate**: Efficiency trend?
3.  **Pipeline**: Enough to hit goal?
4.  **ROI/CAC**: Marketing sustainability?

### 3.2 — Funnel (Process Check)
1.  **Bottlenecks**: Which bar shrinks most?
2.  **Drop-off Reasons**: Why are we losing deals? (Price vs Competition).

### 3.3 — Team (Performance Check)
1.  **Rankings**: Top performers.
2.  **Outliers**: Who is red in Goal? Who has low Win Rate?

### 3.4 — Marketing (Acquisition Check)
1.  **CPL vs Quality**: Cheap leads converting? 
2.  **Channel ROI**: Where is money best spent?

---

## PART 4: GLOSSARY

- **Lead**: Potential customer.
- **Qualified**: Lead with confirmed interest/fit.
- **kWp**: Kilowatt-peak (System Capacity).
- **CAC**: Customer Acquisition Cost.
- **CPL**: Cost Per Lead.
- **CTR**: Click-Through Rate.
- **Win Rate**: Proposal-to-Sale conversion %.
