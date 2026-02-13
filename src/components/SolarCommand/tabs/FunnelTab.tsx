import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Filter, MousePointer, DollarSign } from 'lucide-react';

interface FunnelTabProps {
    data: any;
}

export const FunnelTab: React.FC<FunnelTabProps> = ({ data }) => {
    const { metrics } = data;

    // Mock Funnel Data (Derived from metrics logic in SKILL.md)
    // Stage order: Lead -> Qualificado -> Proposta Enviada -> Negociação -> Fechado
    const funnelStages = [
        { id: 'lead', label: 'Leads', count: metrics.totalLeads, color: 'bg-amber-500', width: '100%' },
        { id: 'qualified', label: 'Qualificados', count: Math.floor(metrics.totalLeads * 0.65), color: 'bg-orange-500', width: '65%' },
        { id: 'proposal', label: 'Propostas Enviadas', count: metrics.proposalsCount, color: 'bg-red-500', width: '45%' },
        { id: 'negotiation', label: 'Em Negociação', count: Math.floor(metrics.proposalsCount * 0.6), color: 'bg-violet-500', width: '30%' },
        { id: 'won', label: 'Fechamento', count: metrics.salesCount, color: 'bg-emerald-500', width: `${(metrics.salesCount / metrics.totalLeads * 100).toFixed(0)}%` },
    ];

    // Channel Data (Pie Chart)
    // Hardcoded colors from SKILL.md
    // Google Ads (#4285F4), Meta Ads (#0668E1), Indicação (#22c55e), Orgânico (#f59e0b), Parceiros (#8b5cf6)
    const channelData = [
        { name: 'Google Ads', value: 45, color: '#4285F4' },
        { name: 'Meta Ads', value: 30, color: '#0668E1' },
        { name: 'Indicação', value: 15, color: '#22c55e' },
        { name: 'Orgânico', value: 5, color: '#f59e0b' },
        { name: 'Parceiros', value: 5, color: '#8b5cf6' },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Sales Funnel Column */}
            <Card className="border-zinc-800/50 bg-zinc-900/50">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                            <Filter className="h-5 w-5 text-amber-500" />
                            Funil de Vendas
                        </h3>
                        <p className="text-sm text-zinc-500">Conversão etapa a etapa</p>
                    </div>

                </CardHeader>
                <CardContent className="space-y-6">
                    {funnelStages.map((stage, index) => {
                        const prevStage = funnelStages[index - 1];
                        const conversion = prevStage ? Math.round((stage.count / prevStage.count) * 100) : 100;

                        return (
                            <div key={stage.id} className="relative group">
                                <div className="flex justify-between items-end mb-1">
                                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                                        {stage.label}
                                    </span>
                                    <div className="text-right">
                                        <span className="text-sm font-bold text-white block">{stage.count}</span>
                                        {index > 0 && <span className="text-xs text-zinc-500">Conv: {conversion}%</span>}
                                    </div>
                                </div>

                                <div className="h-10 bg-zinc-800/50 rounded-lg overflow-hidden relative border border-zinc-800 backdrop-blur-sm">
                                    {/* Bar */}
                                    <div
                                        className={`h-full ${stage.color} opacity-80 group-hover:opacity-100 transition-all duration-500 ease-out flex items-center px-3`}
                                        style={{ width: stage.width }}
                                    >
                                        {/* Optional internal text for wide bars */}
                                    </div>
                                </div>

                                {/* Connector Line (Visual only) */}
                                {index < funnelStages.length - 1 && (
                                    <div className="absolute left-6 -bottom-3 h-3 w-0.5 bg-zinc-800 z-0" />
                                )}
                            </div>
                        );
                    })}
                </CardContent>
            </Card>

            {/* Channels Column */}
            <div className="space-y-6">
                <Card className="border-zinc-800/50 bg-zinc-900/50 h-[380px]">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                            <MousePointer className="h-5 w-5 text-blue-500" />
                            Performance por Canal
                        </h3>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={channelData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {channelData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.5)" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                                    itemStyle={{ color: '#e4e4e7' }}
                                />
                                <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Mini Stats for Channels */}
                <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-zinc-900/30 border-zinc-800">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-zinc-500">Melhor Canal (Vol)</p>
                                <p className="text-lg font-bold text-white">Google Ads</p>
                            </div>
                            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                                <MousePointer className="h-5 w-5" />
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-zinc-900/30 border-zinc-800">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-zinc-500">Maior Ticket</p>
                                <p className="text-lg font-bold text-white">Indicação</p>
                            </div>
                            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                                <DollarSign className="h-5 w-5" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
