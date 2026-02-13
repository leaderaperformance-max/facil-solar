import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Eye, MousePointer, Users, DollarSign } from 'lucide-react';

interface MarketingTabProps {
    data: any;
}

const MetricCard = ({ title, value, sub, icon: Icon, color }: any) => (
    <Card className={`border-${color}-500/20 bg-zinc-900/50`}>
        <CardContent className="p-4 flex items-center justify-between">
            <div>
                <p className="text-sm text-zinc-500">{title}</p>
                <p className="text-2xl font-bold text-white mt-1">{value}</p>
                <p className="text-xs text-zinc-400 mt-1">{sub}</p>
            </div>
            <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-500`}>
                <Icon className="h-6 w-6" />
            </div>
        </CardContent>
    </Card>
);

export const MarketingTab: React.FC<MarketingTabProps> = ({ data }) => {
    // Process marketing data for chart
    const chartData = [
        { month: 'Nov', google: 5200, meta: 3100 },
        { month: 'Dez', google: 4800, meta: 3500 },
        { month: 'Jan', google: 6500, meta: 4000 },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Investimento Total"
                    value="R$ 27.100"
                    sub="Últimos 3 meses"
                    icon={DollarSign}
                    color="rose"
                />
                <MetricCard
                    title="Impressões"
                    value="372k"
                    sub="CTR Médio: 2.1%"
                    icon={Eye}
                    color="blue"
                />
                <MetricCard
                    title="Cliques"
                    value="10.8k"
                    sub="CPC Médio: R$ 2,50"
                    icon={MousePointer}
                    color="amber"
                />
                <MetricCard
                    title="Leads Pagos"
                    value="280"
                    sub="CPL Médio: R$ 96,00"
                    icon={Users}
                    color="emerald"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-zinc-800/50 bg-zinc-900/50">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Investimento por Canal</h3>
                        <p className="text-sm text-zinc-500">Google Ads vs Meta Ads</p>
                    </CardHeader>
                    <CardContent className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <XAxis dataKey="month" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `R$ ${val}`} />
                                <Tooltip
                                    cursor={{ fill: '#27272a' }}
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                                    itemStyle={{ color: '#e4e4e7' }}
                                />
                                <Legend />
                                <Bar dataKey="google" name="Google Ads" fill="#4285F4" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="meta" name="Meta Ads" fill="#0668E1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Insight Card */}
                <Card className="border-zinc-800/50 bg-zinc-900/50">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Insights</h3>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                            <p className="text-sm font-medium text-emerald-400 mb-1">Destaque Positivo</p>
                            <p className="text-xs text-zinc-300">
                                Google Ads teve um aumento de 25% na conversão de leads em Janeiro, reduzindo o CPL para R$ 85,00.
                            </p>
                        </div>
                        <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                            <p className="text-sm font-medium text-orange-400 mb-1">Atenção</p>
                            <p className="text-xs text-zinc-300">
                                Meta Ads apresentou saturação de público nas campanhas de Remarketing. Sugestão: renovar criativos.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
