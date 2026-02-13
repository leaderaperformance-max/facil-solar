import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ArrowUpRight, ArrowDownRight, Users, Target, DollarSign, MousePointer, Percent, Info } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface OverviewTabProps {
    data: any; // Type strictly later
}

const KPICard = ({ title, value, subtext, trend, trendValue, icon: Icon, color }: any) => (
    <Card className={`border-${color}-500/20 bg-gradient-to-br from-${color}-500/10 to-${color}-600/5 hover:border-${color}-500/40 transition-all duration-300`}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg bg-${color}-500/20`}>
                    <Icon className={`h-4 w-4 text-${color}-400`} />
                </div>
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{title}</span>
            </div>
            <Info className="h-4 w-4 text-zinc-600 hover:text-zinc-400 cursor-pointer" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold text-white mb-1">{value}</div>
            <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">{subtext}</span>
                {trend && (
                    <Badge variant={trend === 'up' ? 'success' : 'danger'} className="gap-1 px-1.5 py-0.5">
                        {trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {trendValue}
                    </Badge>
                )}
            </div>
        </CardContent>
    </Card>
);

export const OverviewTab: React.FC<OverviewTabProps> = ({ data }) => {
    const { metrics } = data;

    const kpis = [
        {
            title: 'Total Leads',
            value: metrics.totalLeads,
            subtext: 'vs. mês anterior',
            trend: 'up',
            trendValue: '+12%',
            icon: Users,
            color: 'amber'
        },
        {
            title: 'Vendas',
            value: metrics.salesCount,
            subtext: `Win Rate: ${metrics.winRate.toFixed(1)}%`,
            trend: 'up',
            trendValue: '+5%',
            icon: Target,
            color: 'emerald'
        },
        {
            title: 'Faturamento',
            value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(metrics.revenue),
            subtext: `Ticket: ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(metrics.avgTicket)}`,
            trend: 'down',
            trendValue: '-2%',
            icon: DollarSign,
            color: 'emerald'
        },
        {
            title: 'CAC',
            value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(metrics.cac),
            subtext: 'Custo Aquisição',
            trend: 'up',
            trendValue: '+8%',
            icon: MousePointer, // Using MousePointer as proxy for CAC/Leads logic
            color: 'blue'
        },
        {
            title: 'Investimento',
            value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(metrics.totalInvestment),
            subtext: `ROI: ${metrics.roi.toFixed(0)}%`,
            trend: 'up',
            trendValue: '+15%',
            icon: Percent,
            color: 'rose'
        }
    ];

    // Mock data for chart
    const chartData = [
        { name: 'Sem 1', leads: 12, sales: 2 },
        { name: 'Sem 2', leads: 19, sales: 4 },
        { name: 'Sem 3', leads: 15, sales: 3 },
        { name: 'Sem 4', leads: 22, sales: 6 },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {kpis.map((kpi, idx) => (
                    <KPICard key={idx} {...kpi} />
                ))}
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Evolution Chart */}
                <Card className="lg:col-span-2 border-zinc-800/50 bg-zinc-900/50">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Evolução Mensal</h3>
                        <p className="text-sm text-zinc-500">Comparativo de Leads vs Vendas</p>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                                    itemStyle={{ color: '#e4e4e7' }}
                                />
                                <Area type="monotone" dataKey="leads" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorLeads)" name="Leads" />
                                <Area type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" name="Vendas" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Secondary Chart / Insight */}
                <Card className="border-zinc-800/50 bg-zinc-900/50">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Funil de Conversão</h3>
                        <p className="text-sm text-zinc-500">Eficiência por etapa</p>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {/* Simplified Funnel Representation */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-zinc-400">
                                    <span>Lead ({metrics.totalLeads})</span>
                                    <span>100%</span>
                                </div>
                                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-amber-500 w-full" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-zinc-400">
                                    <span>Qualificado ({Math.floor(metrics.totalLeads * 0.6)})</span>
                                    <span>60%</span>
                                </div>
                                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-orange-500 w-[60%]" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-zinc-400">
                                    <span>Venda ({metrics.salesCount})</span>
                                    <span>{metrics.winRate.toFixed(1)}%</span>
                                </div>
                                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500" style={{ width: `${metrics.winRate}%` }} />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
