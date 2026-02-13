import React, { useState, useMemo } from 'react';
import { useData } from '@/contexts/DataContext';
import { supabase } from '@/lib/supabase';
import { KanbanBoard } from './KanbanBoard';
import { Lead } from '@/data/types';
import { Search, Plus, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { LeadDrawer } from '../drawers/LeadDrawer';

export const KanbanTab: React.FC = () => {
    const { leads, updateLead, addLead } = useData();
    const { user } = useAuth();

    // Drawer State
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | undefined>(undefined);

    // Filters State
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState<'all' | 'B2B' | 'B2C'>('all');
    const [selectedSource, setSelectedSource] = useState<string>('all');

    const handleDragEnd = async (leadId: number, newStage: string) => {
        // 1. Optimistic update in local state (DataContext)
        updateLead(leadId, { current_stage: newStage as any, last_stage_date: new Date().toISOString() });

        // 2. Persist to Supabase
        try {
            const { error } = await supabase
                .from('leads')
                .update({
                    current_stage: newStage,
                    last_stage_date: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                })
                .eq('id', leadId);

            if (error) console.error('Error persisting lead stage:', error);
        } catch (err) {
            console.error('Error updating lead stage:', err);
        }
    };

    const handleCardClick = (lead: Lead) => {
        setSelectedLead(lead);
        setIsDrawerOpen(true);
    };

    const handleNewLead = () => {
        setSelectedLead(undefined);
        setIsDrawerOpen(true);
    };

    const handleSaveLead = (leadData: Partial<Lead>) => {
        if (selectedLead) {
            updateLead(selectedLead.id, leadData);
            // Ideally persist to Supabase here too
            supabase.from('leads').update({ ...leadData, updated_at: new Date().toISOString() }).eq('id', selectedLead.id).then(({ error }) => {
                if (error) console.error('Error updating lead:', error);
            });
        } else {
            // For new leads, we'd need to insert into Supabase and then add to local state
            // But DataContext addLead generates ID based on length, which conflicts with Supabase UUID/Serial
            // For now, let's use DataContext mock add logic which mimics it
            addLead(leadData as any);
            supabase.from('leads').insert([{ ...leadData, user_id: user?.id }]).then(({ error }) => {
                if (error) console.error('Error adding lead:', error);
            });
        }
        setIsDrawerOpen(false);
    };

    // Filter Logic
    const filteredLeads = useMemo(() => {
        return leads.filter((lead: Lead) => {
            // Search
            if (searchTerm && !lead.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                !lead.company_name?.toLowerCase().includes(searchTerm.toLowerCase())) {
                return false;
            }

            // Type
            if (selectedType !== 'all' && lead.client_type !== selectedType) return false;

            // Source
            if (selectedSource !== 'all' && lead.source !== selectedSource) return false;

            return true;
        });
    }, [leads, searchTerm, selectedType, selectedSource]);

    // Stats
    const totalPipelineValue = filteredLeads
        .filter((l: Lead) => ['Proposta Enviada', 'Negociação'].includes(l.current_stage))
        .reduce((sum: number, l: Lead) => sum + (l.proposal_value || 0), 0);

    const conversionRate = useMemo(() => {
        const won = filteredLeads.filter((l: Lead) => l.current_stage === 'Fechado').length;
        const lost = filteredLeads.filter((l: Lead) => l.current_stage === 'Perdido').length;
        const total = won + lost;
        return total > 0 ? ((won / total) * 100).toFixed(1) : '0.0';
    }, [filteredLeads]);

    return (
        <div className="h-full flex flex-col uppercase">
            {/* Header / Filters */}
            <div className="flex flex-col gap-4 mb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-amber-500/10 rounded-lg">
                            <LayoutGrid className="h-5 w-5 text-amber-500" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                Pipeline
                                <span className="text-sm font-normal text-zinc-500">
                                    Mostrando {filteredLeads.length} leads
                                </span>
                            </h2>
                        </div>
                    </div>

                    <button
                        onClick={handleNewLead}
                        className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                        <Plus className="h-4 w-4" />
                        Novo Lead
                    </button>
                </div>

                {/* Filter Bar */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Buscar lead..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="pl-9 pr-4 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500 w-48"
                            />
                        </div>

                        {/* Type Filter */}
                        <div className="flex bg-zinc-800 rounded-lg p-1 border border-zinc-700">
                            <button
                                onClick={() => setSelectedType('all')}
                                className={cn("px-3 py-1 rounded text-xs font-medium transition-colors", selectedType === 'all' ? "bg-zinc-700 text-white" : "text-zinc-400 hover:text-white")}
                            >
                                Todos
                            </button>
                            <button
                                onClick={() => setSelectedType('B2B')}
                                className={cn("px-3 py-1 rounded text-xs font-medium transition-colors", selectedType === 'B2B' ? "bg-blue-500/20 text-blue-400" : "text-zinc-400 hover:text-white")}
                            >
                                B2B
                            </button>
                            <button
                                onClick={() => setSelectedType('B2C')}
                                className={cn("px-3 py-1 rounded text-xs font-medium transition-colors", selectedType === 'B2C' ? "bg-amber-500/20 text-amber-500" : "text-zinc-400 hover:text-white")}
                            >
                                B2C
                            </button>
                        </div>
                    </div>

                    {/* Stats Summary */}
                    <div className="flex items-center gap-4 text-xs">
                        <div className="flex flex-col items-end">
                            <span className="text-zinc-500">Pipeline Total</span>
                            <span className="text-zinc-200 font-bold">
                                {totalPipelineValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                            </span>
                        </div>
                        <div className="w-px h-8 bg-zinc-800" />
                        <div className="flex flex-col items-end">
                            <span className="text-zinc-500">Conversão</span>
                            <span className="text-emerald-400 font-bold">{conversionRate}%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 min-h-0">
                <KanbanBoard
                    leads={filteredLeads}
                    onDragEnd={handleDragEnd}
                    onCardClick={handleCardClick}
                />
            </div>

            {/* Lead Drawer */}
            <LeadDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                leadToEdit={selectedLead}
            />
        </div>
    );
};
