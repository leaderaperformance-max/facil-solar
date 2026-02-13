import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { Users, Award } from 'lucide-react';

interface TeamTabProps {
    data: any;
}

export const TeamTab: React.FC<TeamTabProps> = ({ data }) => {
    const { sellers } = data; // Removed metrics

    // Mock individual performance data
    const teamPerformance = sellers.map((seller: any) => ({
        ...seller,
        leads: Math.floor(Math.random() * 50) + 20,
        sales: Math.floor(Math.random() * 10) + 2,
        conversion: Math.floor(Math.random() * 20) + 10,
        revenue: Math.floor(Math.random() * 100000) + 50000,
    })).sort((a: any, b: any) => b.revenue - a.revenue); // Sort by revenue (ranking)

    const topPerformer = teamPerformance[0];

    // Radar Data (Aggregated vs Top Performer)
    const radarData = [
        { subject: 'Volume Leads', A: 80, B: 100, fullMark: 100 },
        { subject: 'Conversão', A: 45, B: 90, fullMark: 100 },
        { subject: 'Ticket Médio', A: 60, B: 85, fullMark: 100 },
        { subject: 'Ciclo Venda', A: 90, B: 70, fullMark: 100 },
        { subject: 'Engajamento', A: 75, B: 95, fullMark: 100 },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/20">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-amber-500 font-medium uppercase">Top Performer</p>
                            <p className="text-xl font-bold text-white mt-1">{topPerformer.name}</p>
                            <p className="text-xs text-zinc-400">R$ {topPerformer.revenue.toLocaleString()} em vendas</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold">
                            1º
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800">
                    <CardContent className="p-4">
                        <p className="text-sm text-zinc-500">Meta do Time</p>
                        <div className="mt-2 flex items-end gap-2">
                            <span className="text-2xl font-bold text-white">78%</span>
                            <span className="text-sm text-zinc-500 mb-1">atingida</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[78%]" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800">
                    <CardContent className="p-4">
                        <p className="text-sm text-zinc-500">Vendedores Ativos</p>
                        <div className="mt-2 flex items-center gap-2">
                            <Users className="h-6 w-6 text-zinc-400" />
                            <span className="text-2xl font-bold text-white">{sellers.length}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Detailed Table */}
                <Card className="lg:col-span-2 border-zinc-800/50 bg-zinc-900/50">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Ranking de Performance</h3>
                    </CardHeader>
                    <div className="p-0">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-zinc-900/50 text-zinc-400 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-3">Vendedor</th>
                                    <th className="px-6 py-3">Leads</th>
                                    <th className="px-6 py-3">Vendas</th>
                                    <th className="px-6 py-3">Conversão</th>
                                    <th className="px-6 py-3 text-right">Receita</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800/50">
                                {teamPerformance.map((seller: any, idx: number) => (
                                    <tr key={seller.id} className="hover:bg-zinc-800/30 transition-colors group">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${idx === 0 ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-white'}`}>
                                                {seller.initials}
                                            </div>
                                            <span className="font-medium text-white">{seller.name}</span>
                                            {idx === 0 && <Award className="h-4 w-4 text-amber-500" />}
                                        </td>
                                        <td className="px-6 py-4 text-zinc-300">{seller.leads}</td>
                                        <td className="px-6 py-4 text-zinc-300">{seller.sales}</td>
                                        <td className="px-6 py-4">
                                            <Badge variant={seller.conversion > 15 ? 'success' : 'default'}>
                                                {seller.conversion}%
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right font-bold text-white">
                                            R$ {seller.revenue.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Radar Chart */}
                <Card className="border-zinc-800/50 bg-zinc-900/50">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Análise de Competência</h3>
                        <p className="text-sm text-zinc-500">Média (A) vs Top Performer (B)</p>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="#3f3f46" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar name="Média Time" dataKey="A" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
                                <Radar name="Top Performer" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                                    itemStyle={{ color: '#e4e4e7' }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
