import React, { useState, useMemo } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Lead } from '@/data/types';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from './KanbanCard';

interface KanbanBoardProps {
    leads: Lead[];
    onDragEnd: (leadId: number, newStage: string) => void;
    onCardClick?: (lead: Lead) => void;
}

const STAGES = [
    { id: 'Lead', title: 'Lead', color: 'amber' },
    { id: 'Qualificado', title: 'Qualificado', color: 'orange' },
    { id: 'Proposta Enviada', title: 'Orçamento Enviado', color: 'red' },
    { id: 'Negociação', title: 'Negociação', color: 'violet' },
    { id: 'Fechado', title: 'Fechado', color: 'emerald' },
    { id: 'Perdido', title: 'Perdido', color: 'slate' },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ leads, onDragEnd, onCardClick }) => {
    const [activeId, setActiveId] = useState<number | null>(null);

    // Group leads by stage
    const columns = useMemo(() => {
        const groups: Record<string, Lead[]> = {};
        STAGES.forEach(s => groups[s.id] = []);
        leads.forEach(l => {
            if (groups[l.current_stage]) {
                groups[l.current_stage].push(l);
            }
        });
        return groups;
    }, [leads]);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5, // Avoid accidental drags
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as number);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over) {
            setActiveId(null);
            return;
        }

        const activeLeadId = active.id as number;
        const overId = over.id;

        // Find the lead
        const lead = leads.find(l => l.id === activeLeadId);
        if (!lead) return;

        // If dropped on a column
        let newStage = '';

        // Check if dropped on a column directly
        if (STAGES.some(s => s.id === overId)) {
            newStage = overId as string;
        } else {
            // Dropped on another card?
            // We need to find which column that card belongs to
            const overLead = leads.find(l => l.id === overId);
            if (overLead) {
                newStage = overLead.current_stage;
            }
        }

        if (newStage && newStage !== lead.current_stage) {
            onDragEnd(activeLeadId, newStage);
        }

        setActiveId(null);
    };

    const activeLead = activeId ? leads.find(l => l.id === activeId) : null;

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="flex bg-black/50 overflow-x-auto pb-4 gap-4 h-[calc(100vh-220px)] min-h-[500px]">
                {STAGES.map(stage => (
                    <KanbanColumn
                        key={stage.id}
                        id={stage.id}
                        title={stage.title}
                        color={stage.color}
                        leads={columns[stage.id]}
                        onCardClick={onCardClick}
                    />
                ))}
            </div>

            <DragOverlay>
                {activeLead ? (
                    <div className="rotate-2 scale-105 cursor-grabbing">
                        <KanbanCard lead={activeLead} index={0} />
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
};
