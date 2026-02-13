import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { useData } from '@/contexts/DataContext';
import { Badge } from '@/components/ui/Badge';
import { Lead } from '@/data/types';
import { Plus, Search, Filter, AlertCircle, Edit2, Trash2 } from 'lucide-react';
import { LeadDrawer } from '../drawers/LeadDrawer';

export const LeadsSubTab: React.FC = () => {
    const { leads, sellers, deleteLead } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | undefined>(undefined);

    // Filter Logic
    const filteredLeads = useMemo(() => {
        return leads.filter(lead =>
            (lead.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (lead.company_name?.toLowerCase() || '').includes(searchTerm.toLowerCase())
        ).sort((a, b) => new Date(b.entry_date).getTime() - new Date(a.entry_date).getTime());
    }, [leads, searchTerm]);

    const handleEdit = (lead: Lead) => {
        setSelectedLead(lead);
        setIsDrawerOpen(true);
    };

    const handleNew = () => {
        setSelectedLead(undefined);
        setIsDrawerOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm('Tem certeza que deseja excluir este lead?')) {
            deleteLead(id);
        }
    };

    // Stats
    const currentMonth = new Date().toISOString().substring(0, 7);
    const totalMonth = leads.filter(l => l.month_ref === currentMonth).length;
    const noSeller = leads.filter(l => !l.seller_id).length;

    // Helper to find seller name
    const getSellerName = (id: number) => sellers.find(s => s.id === id)?.name.split(' ')[0] || '-';

    return (
        <div className="space-y-6">
            {/* Top Controls */}
            <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex flex-1 gap-2">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Buscar por nome ou empresa..."
                            className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <button
                    onClick={handleNew}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    Novo Lead
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-zinc-900/50 border-zinc-800 p-4 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-zinc-500">Total no Mês</p>
                        <p className="text-2xl font-bold text-white">{totalMonth}</p>
                    </div>
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500"><Filter className="h-5 w-5" /></div>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800 p-4 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-zinc-500">Sem Vendedor</p>
                        <p className="text-2xl font-bold text-white">{noSeller}</p>
                    </div>
                    <div className="p-2 bg-red-500/10 rounded-lg text-red-500"><AlertCircle className="h-5 w-5" /></div>
                </Card>
            </div>

            {/* Table */}
            <Card className="border-zinc-800 bg-zinc-900/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-400 uppercase bg-zinc-900/50 border-b border-zinc-800">
                            <tr>
                                <th className="px-6 py-3">Data</th>
                                <th className="px-6 py-3">Nome / Empresa</th>
                                <th className="px-6 py-3">Tipo</th>
                                <th className="px-6 py-3">Fonte</th>
                                <th className="px-6 py-3">Vendedor</th>
                                <th className="px-6 py-3">Estágio</th>
                                <th className="px-6 py-3 text-right">Valor</th>
                                <th className="px-6 py-3 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/50">
                            {filteredLeads.map((lead) => (
                                <tr key={lead.id} className="hover:bg-zinc-800/30 transition-colors group">
                                    <td className="px-6 py-4 text-zinc-400 whitespace-nowrap">
                                        {new Date(lead.entry_date).toLocaleDateString('pt-BR')}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-white">{lead.name}</div>
                                        {lead.company_name && <div className="text-xs text-zinc-500">{lead.company_name}</div>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant="outline" className={lead.client_type === 'B2B' ? 'border-blue-500/30 text-blue-400' : 'border-amber-500/30 text-amber-400'}>
                                            {lead.client_type}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-300">{lead.source}</td>
                                    <td className="px-6 py-4 text-zinc-300">{getSellerName(lead.seller_id)}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={lead.current_stage === 'Fechado' ? 'success' : lead.current_stage === 'Perdido' ? 'secondary' : 'default'}>
                                            {lead.current_stage}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-right text-zinc-300 whitespace-nowrap">
                                        {lead.proposal_value ? `R$ ${lead.proposal_value.toLocaleString()}` : '-'}
                                    </td>
                                    <td className="px-6 py-4 flex justify-center gap-2">
                                        <button onClick={() => handleEdit(lead)} className="p-1 hover:text-amber-500 transition-colors text-zinc-500">
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                        <button onClick={() => handleDelete(lead.id)} className="p-1 hover:text-red-500 transition-colors text-zinc-500">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredLeads.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="px-6 py-8 text-center text-zinc-500">
                                        Nenhum lead encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Form Drawer */}
            {isDrawerOpen && (
                <LeadDrawer
                    isOpen={isDrawerOpen}
                    onClose={() => setIsDrawerOpen(false)}
                    leadToEdit={selectedLead}
                />
            )}
        </div>
    );
};
