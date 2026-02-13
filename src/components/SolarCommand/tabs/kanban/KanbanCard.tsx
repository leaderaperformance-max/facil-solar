import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { MoreVertical, Phone, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Lead, LeadStage } from '@/data/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface KanbanCardProps {
    lead: Lead;
    index: number;
    onClick?: () => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({ lead, index, onClick }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: lead.id,
        data: {
            type: 'Lead',
            lead,
        },
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="bg-zinc-800/50 border-2 border-amber-500/50 rounded-lg p-4 h-[180px] opacity-50"
            />
        );
    }

    // Calc time in stage (mock for now if last_stage_date missing)
    const daysInStage = lead.last_stage_date
        ? Math.floor((new Date().getTime() - new Date(lead.last_stage_date).getTime()) / (1000 * 60 * 60 * 24))
        : 0;

    const isStagnant = daysInStage > 7;
    const isCritical = daysInStage > 15;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={onClick}
            className={cn(
                "group relative bg-zinc-800/70 border border-zinc-700/50 rounded-lg p-3 shadow-sm hover:border-zinc-600 hover:shadow-md transition-all cursor-grab active:cursor-grabbing",
                isCritical && "border-l-4 border-l-red-500",
                !isCritical && isStagnant && "border-l-4 border-l-amber-500",
                lead.current_stage === 'Fechado' && "bg-emerald-950/10 border-emerald-500/20",
                lead.current_stage === 'Perdido' && "opacity-60"
            )}
        >
            {/* Header: Tags & Menu */}
            <div className="flex justify-between items-start mb-2">
                <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className={cn(
                        "text-[10px] h-5 px-1.5 border-0",
                        lead.client_type === 'B2B' ? "bg-blue-500/10 text-blue-400" : "bg-amber-500/10 text-amber-400"
                    )}>
                        {lead.client_type}
                    </Badge>
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5 border-0 bg-zinc-700/30 text-zinc-400">
                        {lead.source}
                    </Badge>
                    {(lead.tags || []).map(tagId => {
                        const tagMap: Record<number, { name: string, color: string }> = {
                            1: { name: 'Quente', color: 'red' },
                            2: { name: 'Morno', color: 'orange' },
                            3: { name: 'Frio', color: 'blue' },
                            4: { name: 'Urgente', color: 'rose' },
                        };
                        const tag = tagMap[tagId];
                        if (!tag) return null;
                        return (
                            <Badge key={tagId} variant="outline" className={cn(
                                "text-[10px] h-5 px-1.5 border-0",
                                `bg-${tag.color}-500/10 text-${tag.color}-400`
                            )}>
                                {tag.name}
                            </Badge>
                        );
                    })}
                </div>
                <button className="text-zinc-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="h-4 w-4" />
                </button>
            </div>

            {/* Main Content */}
            <div className="mb-3">
                <h4 className={cn("text-sm font-semibold text-white leading-tight mb-0.5", lead.current_stage === 'Perdido' && "line-through decoration-zinc-500")}>
                    {lead.name}
                </h4>
                {lead.company_name && (
                    <p className="text-xs text-zinc-500 truncate">{lead.company_name}</p>
                )}
            </div>

            {/* Value & Power */}
            <div className="flex items-baseline gap-2 mb-3">
                <span className="text-sm font-bold text-zinc-100">
                    {lead.proposal_value
                        ? lead.proposal_value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
                        : <span className="text-zinc-600 font-normal italic">Sem valor</span>}
                </span>
                {lead.kwp && (
                    <span className="text-xs text-zinc-500">{lead.kwp} kWp</span>
                )}
            </div>

            {/* Footer: Contact & Meta */}
            <div className="flex items-center justify-between text-xs text-zinc-500 border-t border-zinc-700/30 pt-2 mt-auto">
                <div className="flex items-center gap-2">
                    <a
                        href={`https://wa.me/55${lead.phone.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
                        onClick={e => e.stopPropagation()}
                    >
                        <Phone className="h-3 w-3" />
                    </a>
                    <span className="flex items-center gap-1" title={`No estágio há ${daysInStage} dias`}>
                        <Clock className="h-3 w-3" />
                        {daysInStage}d
                    </span>
                </div>

                {/* Vendedor (placeholder por enquanto) */}
                <span>Rafael</span>
            </div>

            {/* Indicators */}
            {isCritical && (
                <div className="absolute top-2 right-8" title="Inativo há +15 dias">
                    <AlertTriangle className="h-3 w-3 text-red-500" />
                </div>
            )}
            {lead.current_stage === 'Fechado' && (
                <div className="absolute top-2 right-8">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
            )}
        </div>
    );
};
