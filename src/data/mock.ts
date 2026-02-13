export interface Seller {
    id: number;
    name: string;
    initials: string;
    monthly_goal: number;
    active: boolean;
    hire_date: string;
}

export interface Lead {
    id: number;
    entry_date: string;
    month_ref: string;
    seller_id: number;
    source: 'Google Ads' | 'Meta Ads' | 'Indication' | 'Organic' | 'Partners';
    client_type: 'B2B' | 'B2C';
    proposal_value?: number;
    current_stage: 'Lead' | 'Qualificado' | 'Proposta Enviada' | 'Negociação' | 'Fechado' | 'Perdido';
    is_won: boolean;
    closing_date?: string;
    lost_reason?: string;
    kwp?: number;
    lead_name: string;
    company_name?: string;
    city: string;
    phone: string;
}

export interface MarketingData {
    month_ref: string;
    channel: 'Google Ads' | 'Meta Ads';
    investment: number;
    impressions: number;
    clicks: number;
    leads_generated: number;
}

// Mock Data Generators

export const sellers: Seller[] = [
    { id: 1, name: "Rafael Lima", initials: "RL", monthly_goal: 180000, active: true, hire_date: "2024-03-15" },
    { id: 2, name: "Camila Santos", initials: "CS", monthly_goal: 150000, active: true, hire_date: "2024-05-10" },
    { id: 3, name: "Bruno Costa", initials: "BC", monthly_goal: 120000, active: true, hire_date: "2024-08-01" },
    { id: 4, name: "Juliana Alves", initials: "JA", monthly_goal: 150000, active: true, hire_date: "2024-06-20" },
    { id: 5, name: "Lucas Pereira", initials: "LP", monthly_goal: 100000, active: true, hire_date: "2024-09-12" },
];

export const marketingData: MarketingData[] = [
    // Nov 2025
    { month_ref: "2025-11", channel: "Google Ads", investment: 5200, impressions: 45000, clicks: 1800, leads_generated: 45 },
    { month_ref: "2025-11", channel: "Meta Ads", investment: 3100, impressions: 85000, clicks: 1200, leads_generated: 38 },
    // Dec 2025
    { month_ref: "2025-12", channel: "Google Ads", investment: 4800, impressions: 42000, clicks: 1600, leads_generated: 40 },
    { month_ref: "2025-12", channel: "Meta Ads", investment: 3500, impressions: 90000, clicks: 1400, leads_generated: 42 },
    // Jan 2026
    { month_ref: "2026-01", channel: "Google Ads", investment: 6500, impressions: 55000, clicks: 2200, leads_generated: 60 },
    { month_ref: "2026-01", channel: "Meta Ads", investment: 4000, impressions: 95000, clicks: 1800, leads_generated: 55 },
];

// Generate leads function (simplified for mock)
export const leads: Lead[] = [
    {
        id: 1001,
        entry_date: "2026-01-05",
        month_ref: "2026-01",
        seller_id: 1,
        source: "Google Ads",
        client_type: "B2C",
        lead_name: "Marcos Oliveira",
        city: "Santarém",
        phone: "(93) 99999-1111",
        current_stage: "Fechado",
        is_won: true,
        proposal_value: 35000,
        kwp: 6.5,
        closing_date: "2026-01-20"
    },
    {
        id: 1002,
        entry_date: "2026-01-08",
        month_ref: "2026-01",
        seller_id: 2,
        source: "Meta Ads",
        client_type: "B2B",
        lead_name: "Empresa XYZ",
        company_name: "Indústria Têxtil Ltda",
        city: "Manaus",
        phone: "(92) 98888-2222",
        current_stage: "Negociação",
        is_won: false,
        proposal_value: 120000,
        kwp: 35.0
    },
    // Add more mock leads as needed or generate procedurally
];
