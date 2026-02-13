import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { useData } from '@/contexts/DataContext';
import { MarketingData } from '@/data/types';
import { Plus, Save, Trash2, AlertTriangle } from 'lucide-react';

export const MarketingSubTab: React.FC = () => {
    const { marketing, addMarketingData, updateMarketingData, deleteMarketingData } = useData();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editForm, setEditForm] = useState<Partial<MarketingData>>({});

    // Group By Month ?? Or just flat list sorted by date
    const sortedData = [...marketing].sort((a, b) => b.month_ref.localeCompare(a.month_ref));

    const handleEdit = (data: MarketingData) => {
        setEditingId(data.id);
        setEditForm({ ...data });
    };

    const handleSaveInner = (id: string) => {
        if (editForm.leads_generated && editForm.clicks && editForm.leads_generated > editForm.clicks) {
            alert('Atenção: Leads não podem ser maiores que cliques!');
            return;
        }
        updateMarketingData(id, editForm);
        setEditingId(null);
    };

    const handleDelete = (id: string) => {
        if (confirm('Tem certeza?')) deleteMarketingData(id);
    };

    const handleAddNew = () => {
        // Find next month or current month to suggest
        const today = new Date().toISOString().substring(0, 7);
        const channels = ['Google Ads', 'Meta Ads'];

        channels.forEach(channel => {
            addMarketingData({
                month_ref: today,
                channel,
                investment: 0,
                impressions: 0,
                clicks: 0,
                leads_generated: 0
            });
        });
        // Scroll to top?
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-zinc-900/50 p-4 rounded-lg border border-zinc-800">
                <div>
                    <h3 className="text-white font-medium">Histórico de Mídia Paga</h3>
                    <p className="text-sm text-zinc-500">Google Ads e Meta Ads</p>
                </div>
                <button onClick={handleAddNew} className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg font-medium transition-colors border border-zinc-700">
                    <Plus className="h-4 w-4" />
                    Adicionar Mês Atual
                </button>
            </div>

            <Card className="border-zinc-800 bg-zinc-900/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-400 uppercase bg-zinc-900/50 border-b border-zinc-800">
                            <tr>
                                <th className="px-6 py-3">Mês</th>
                                <th className="px-6 py-3">Canal</th>
                                <th className="px-6 py-3">Investimento (R$)</th>
                                <th className="px-6 py-3">Impressões</th>
                                <th className="px-6 py-3">Cliques</th>
                                <th className="px-6 py-3">Leads</th>
                                <th className="px-6 py-3">CPL</th>
                                <th className="px-6 py-3 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/50">
                            {sortedData.map((row) => {
                                const isEditing = editingId === row.id;
                                const cpl = row.leads_generated > 0 ? row.investment / row.leads_generated : 0;
                                const hasError = row.leads_generated > row.clicks;

                                return (
                                    <tr key={row.id} className="hover:bg-zinc-800/30 transition-colors">
                                        <td className="px-6 py-4 text-zinc-300 font-medium">{row.month_ref}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${row.channel === 'Google Ads' ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-600/10 text-blue-500'}`}>
                                                {row.channel}
                                            </span>
                                        </td>

                                        {/* Editable Fields */}
                                        <td className="px-6 py-4">
                                            {isEditing ? (
                                                <input type="number" className="w-24 bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-white focus:border-amber-500 outline-none"
                                                    value={editForm.investment} onChange={e => setEditForm({ ...editForm, investment: Number(e.target.value) })} />
                                            ) : (
                                                <span className="text-zinc-300">R$ {row.investment.toLocaleString()}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-zinc-400">
                                            {isEditing ? (
                                                <input type="number" className="w-20 bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-white focus:border-amber-500 outline-none"
                                                    value={editForm.impressions} onChange={e => setEditForm({ ...editForm, impressions: Number(e.target.value) })} />
                                            ) : row.impressions.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-zinc-400">
                                            {isEditing ? (
                                                <input type="number" className="w-20 bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-white focus:border-amber-500 outline-none"
                                                    value={editForm.clicks} onChange={e => setEditForm({ ...editForm, clicks: Number(e.target.value) })} />
                                            ) : row.clicks.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            {isEditing ? (
                                                <input type="number" className="w-20 bg-zinc-950 border border-zinc-700 rounded px-2 py-1 text-white focus:border-amber-500 outline-none"
                                                    value={editForm.leads_generated} onChange={e => setEditForm({ ...editForm, leads_generated: Number(e.target.value) })} />
                                            ) : (
                                                <div className="flex items-center gap-2">
                                                    <span className="text-white font-bold">{row.leads_generated}</span>
                                                    {hasError && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                                                </div>
                                            )}
                                        </td>

                                        {/* Calculated */}
                                        <td className="px-6 py-4 text-zinc-400 text-xs">
                                            R$ {cpl.toFixed(2)}
                                        </td>

                                        <td className="px-6 py-4 flex justify-center gap-2">
                                            {isEditing ? (
                                                <button onClick={() => handleSaveInner(row.id)} className="p-1 hover:text-emerald-500 bg-emerald-500/10 rounded text-emerald-400 transition-colors">
                                                    <Save className="h-4 w-4" />
                                                </button>
                                            ) : (
                                                <button onClick={() => handleEdit(row)} className="p-1 hover:text-amber-500 transition-colors text-zinc-600 hover:bg-zinc-800 rounded">
                                                    Edit
                                                </button>
                                            )}
                                            {!isEditing && (
                                                <button onClick={() => handleDelete(row.id)} className="p-1 hover:text-red-500 transition-colors text-zinc-600 hover:bg-zinc-800 rounded">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
