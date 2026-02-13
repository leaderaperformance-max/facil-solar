import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Lead } from '@/data/types';
import { cn } from '@/lib/utils';
import { KanbanCard } from './KanbanCard';

interface KanbanColumnProps {
    id: string;
    title: string;
    color: string;
    leads: Lead[];
    onCardClick?: (lead: Lead) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({ id, title, color, leads, onCardClick }) => {
    const { setNodeRef, isOver } = useDroppable({
        id: id,
        data: {
            type: 'Column',
            columnId: id,
        },
    });

    const totalValue = leads.reduce((acc, lead) => acc + (lead.proposal_value || 0), 0);

    // Color map for borders/backgrounds based on the header color
    const colorClasses: Record<string, { border: string, bg: string, text: string }> = {
        'slate': { border: 'border-slate-500', bg: 'bg-slate-500/10', text: 'text-slate-400' },
        'blue': { border: 'border-blue-500', bg: 'bg-blue-500/10', text: 'text-blue-400' },
        'amber': { border: 'border-amber-500', bg: 'bg-amber-500/10', text: 'text-amber-400' },
        'orange': { border: 'border-orange-500', bg: 'bg-orange-500/10', text: 'text-orange-400' },
        'violet': { border: 'border-violet-500', bg: 'bg-violet-500/10', text: 'text-violet-400' }, // For Negotiation
        'emerald': { border: 'border-emerald-500', bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
        'red': { border: 'border-red-500', bg: 'bg-red-500/10', text: 'text-red-400' },
    };

    // Map stage colors from config/mock to these keys
    // This is a bit manual, ideally should come from config, but for now map by approximate color name
    const getColorKey = (c: string) => {
        if (c.includes('slate')) return 'slate';
        if (c.includes('blue')) return 'blue';
        if (c.includes('amber')) return 'amber';
        if (c.includes('orange')) return 'orange';
        if (c.includes('violet') || c === 'purple') return 'violet';
        if (c.includes('emerald') || c.includes('green')) return 'emerald';
        if (c.includes('red')) return 'red';
        return 'slate';
    };

    const colorKey = getColorKey(color);
    const theme = colorClasses[colorKey];

    return (
        <div className="flex flex-col h-full min-w-[280px] max-w-[320px] rounded-xl bg-zinc-900/40 border border-zinc-800/50">
            {/* Header */}
            <div className={cn(
                "p-3 rounded-t-xl border-b border-zinc-800 backdrop-blur-sm sticky top-0 z-10",
                isOver ? "bg-zinc-800/80" : "bg-zinc-900/80"
            )}>
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                        <div className={cn("w-2 h-2 rounded-full", theme.bg.replace('/10', ''))} />
                        <h3 className="font-semibold text-sm text-zinc-100">{title}</h3>
                        <span className="text-xs text-zinc-500 font-medium">({leads.length})</span>
                    </div>
                </div>
                <div className="text-xs font-mono text-zinc-400 pl-4">
                    {totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
                </div>
            </div>

            {/* Droppable Area */}
            <div
                ref={setNodeRef}
                className={cn(
                    "flex-1 p-2 space-y-3 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent transition-colors",
                    isOver && "bg-amber-500/5 ring-1 ring-inset ring-amber-500/20"
                )}
            >
                <SortableContext items={leads.map(l => l.id)} strategy={verticalListSortingStrategy}>
                    {leads.map((lead, index) => (
                        <KanbanCard
                            key={lead.id}
                            lead={lead}
                            index={index}
                            onClick={onCardClick ? () => onCardClick(lead) : undefined}
                        />
                    ))}
                </SortableContext>
            </div>
        </div>
    );
};
