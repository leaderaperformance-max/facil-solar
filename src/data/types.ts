export type ClientType = 'B2B' | 'B2C';
export type LeadSource = 'Google Ads' | 'Meta Ads' | 'Indication' | 'Organic' | 'Partners' | string;
export type LeadStage = 'Lead' | 'Qualificado' | 'Proposta Enviada' | 'Negociação' | 'Fechado' | 'Perdido';
export type MarketingChannel = 'Google Ads' | 'Meta Ads' | string;

export interface Tag {
    id: number;
    name: string;
    color: string;
    active: boolean;
}

export interface LeadHistory {
    stage: LeadStage;
    date: string;
    seller_name: string;
}

export interface LeadNote {
    text: string;
    date: string;
    author: string;
}

export interface Lead {
    id: number;
    // Contact Info
    name: string;
    phone: string;
    email?: string;
    company_name?: string; // B2B
    city: string;
    state: string;

    // Classification
    entry_date: string; // YYYY-MM-DD
    month_ref: string; // YYYY-MM
    seller_id: number;
    source: LeadSource;
    client_type: ClientType;

    // Opportunity
    current_stage: LeadStage;
    proposal_value?: number;
    kwp?: number;
    closing_date?: string; // Required if Closed
    lost_reason?: string; // Required if Lost

    // Meta
    created_at: string;
    updated_at: string;
    notes?: string;

    // Kanban
    tags?: number[];
    history?: LeadHistory[];
    last_stage_date?: string;
    timeline_notes?: LeadNote[];
    kanban_order?: number;
}

export interface Seller {
    id: number;
    name: string;
    initials: string;
    email?: string;
    phone?: string;
    monthly_goal: number;
    active: boolean;
    hire_date: string;
    avatar_color?: string; // Tailwind class or hex
}

export interface MarketingData {
    id: string; // generated from month_ref + channel
    month_ref: string; // YYYY-MM
    channel: MarketingChannel;
    investment: number;
    impressions: number;
    clicks: number;
    leads_generated: number;
}

export interface GlobalGoals {
    monthly_revenue: number;
    monthly_sales_qty: number;
    monthly_leads_qty: number;
    target_win_rate: number; // percentage
    max_cac: number;
    target_cycle_days: number;
}

export interface AppConfig {
    filter_months_lookback: number; // default 5
    currency: string; // BRL
    timezone: string; // America/Sao_Paulo
    custom_sources: string[];
    custom_stages: { name: string; color: string; order: number }[];
}

export interface DataContextType {
    leads: Lead[];
    sellers: Seller[];
    marketing: MarketingData[];
    goals: GlobalGoals;
    config: AppConfig;

    // Actions
    addLead: (lead: Omit<Lead, 'id' | 'created_at' | 'updated_at' | 'month_ref'>) => void;
    updateLead: (id: number, data: Partial<Lead>) => void;
    deleteLead: (id: number) => void;

    addSeller: (seller: Omit<Seller, 'id'>) => void;
    updateSeller: (id: number, data: Partial<Seller>) => void;
    toggleSellerStatus: (id: number) => void;

    addMarketingData: (data: Omit<MarketingData, 'id'>) => void;
    updateMarketingData: (id: string, data: Partial<MarketingData>) => void;
    deleteMarketingData: (id: string) => void;

    updateGoals: (goals: Partial<GlobalGoals>) => void;
    updateConfig: (config: Partial<AppConfig>) => void;

    resetData: () => void;
    exportData: () => void;
    importData: (jsonData: string) => boolean;
}
