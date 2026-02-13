import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { useData } from '@/contexts/DataContext';
import { Save } from 'lucide-react';

export const GoalsSubTab: React.FC = () => {
    const { goals, updateGoals, config, updateConfig } = useData();
    const [localGoals, setLocalGoals] = useState(goals);

    // Config state could be added here too

    const handleSave = () => {
        updateGoals(localGoals);
        alert('Metas atualizadas com sucesso!');
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Global Goals */}
                <Card className="border-zinc-800 bg-zinc-900/50">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Metas Globais da Empresa</h3>
                        <p className="text-sm text-zinc-500">Defina os objetivos mensais para o dashboard</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm text-zinc-400">Meta de Faturamento Mensal (R$)</label>
                            <input type="number" className="w-full p-2 bg-zinc-950 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                value={localGoals.monthly_revenue} onChange={e => setLocalGoals({ ...localGoals, monthly_revenue: Number(e.target.value) })} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm text-zinc-400">Meta de Vendas (Qtd)</label>
                                <input type="number" className="w-full p-2 bg-zinc-950 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={localGoals.monthly_sales_qty} onChange={e => setLocalGoals({ ...localGoals, monthly_sales_qty: Number(e.target.value) })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-zinc-400">Meta de Leads (Qtd)</label>
                                <input type="number" className="w-full p-2 bg-zinc-950 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={localGoals.monthly_leads_qty} onChange={e => setLocalGoals({ ...localGoals, monthly_leads_qty: Number(e.target.value) })} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm text-zinc-400">Win Rate Alvo (%)</label>
                                <input type="number" className="w-full p-2 bg-zinc-950 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={localGoals.target_win_rate} onChange={e => setLocalGoals({ ...localGoals, target_win_rate: Number(e.target.value) })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-zinc-400">CAC Máximo (R$)</label>
                                <input type="number" className="w-full p-2 bg-zinc-950 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={localGoals.max_cac} onChange={e => setLocalGoals({ ...localGoals, max_cac: Number(e.target.value) })} />
                            </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                            <button onClick={handleSave} className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded font-bold shadow-lg shadow-amber-500/10 transition-colors">
                                <Save className="h-4 w-4" />
                                Salvar Alterações
                            </button>
                        </div>
                    </CardContent>
                </Card>

                {/* Configurations */}
                <Card className="border-zinc-800 bg-zinc-900/50 opacity-70 pointer-events-none">
                    <CardHeader>
                        <h3 className="text-lg font-semibold text-white">Configurações Avançadas</h3>
                        <p className="text-sm text-zinc-500">Em breve: Personalização de canais e estágios</p>
                    </CardHeader>
                    <CardContent>
                        <div className="p-4 bg-zinc-950/50 rounded border border-zinc-800 text-center text-zinc-500 text-sm">
                            Funcionalidade em desenvolvimento para a próxima versão.
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
