import { useMemo } from 'react';
import { useData } from '@/contexts/DataContext';
import { Lead, MarketingData } from '@/data/types';

interface DashboardFilters {
    period: string; // 'all' | '2025-11' etc
    sellerId: string; // 'all' | number
    source: string; // 'all' | 'Google Ads' etc
    clientType: string; // 'all' | 'B2B' | 'B2C'
}

export function useDashboardData(filters: DashboardFilters) {
    const { leads, sellers, marketing, goals, config } = useData();

    const filteredLeads = useMemo(() => {
        return leads.filter((lead: Lead) => {
            // Filter by Period (Month Ref)
            if (filters.period !== 'all' && lead.month_ref !== filters.period) return false;

            // Filter by Seller
            if (filters.sellerId !== 'all' && lead.seller_id !== Number(filters.sellerId)) return false;

            // Filter by Source
            if (filters.source !== 'all' && lead.source !== filters.source) return false;

            // Filter by Client Type
            if (filters.clientType !== 'all' && lead.client_type !== filters.clientType) return false;

            return true;
        });
    }, [filters, leads]);

    const metrics = useMemo(() => {
        const totalLeads = filteredLeads.length;
        const sales = filteredLeads.filter((l: Lead) => l.current_stage === 'Fechado');
        const revenue = sales.reduce((acc: number, curr: Lead) => acc + (curr.proposal_value || 0), 0);
        const proposals = filteredLeads.filter((l: Lead) => ['Proposta Enviada', 'Negociação', 'Fechado', 'Perdido'].includes(l.current_stage));
        const activePipeline = filteredLeads.filter((l: Lead) => ['Qualificado', 'Proposta Enviada', 'Negociação'].includes(l.current_stage));

        // Calculate Win Rate (Sales / Proposals)
        const winRate = proposals.length > 0 ? (sales.length / proposals.length) * 100 : 0;

        // Average Ticket
        const avgTicket = sales.length > 0 ? revenue / sales.length : 0;

        // Marketing Investment
        const filteredMarketing = marketing.filter((m: MarketingData) => {
            if (filters.period !== 'all' && m.month_ref !== filters.period) return false;
            if (filters.source !== 'all' && m.channel !== filters.source) return false;
            return true;
        });

        const totalInvestment = filteredMarketing.reduce((acc: number, curr: MarketingData) => acc + curr.investment, 0);
        const cac = sales.length > 0 ? totalInvestment / sales.length : 0;
        const roi = totalInvestment > 0 ? ((revenue - totalInvestment) / totalInvestment) * 100 : 0;

        return {
            totalLeads,
            salesCount: sales.length,
            revenue,
            proposalsCount: proposals.length,
            pipelineValue: activePipeline.reduce((acc: number, curr: Lead) => acc + (curr.proposal_value || 0), 0),
            winRate,
            avgTicket,
            totalInvestment,
            cac,
            roi
        };
    }, [filteredLeads, marketing, filters]);

    // Generate available months based on data + config lookback
    const availableMonths = useMemo(() => {
        const months = new Set(leads.map((l: Lead) => l.month_ref));
        marketing.forEach(m => months.add(m.month_ref));
        return [...months].sort().reverse(); // Newest first
    }, [leads, marketing]);

    return {
        filteredLeads,
        metrics,
        sellers,
        availableMonths,
        goals,
        config
    };
}
