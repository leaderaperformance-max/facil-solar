import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { useData } from '@/contexts/DataContext';
import { Seller } from '@/data/types';
import { Plus, User, Edit2, Power } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const SellersSubTab: React.FC = () => {
    const { sellers, addSeller, updateSeller, toggleSellerStatus, leads } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSeller, setEditingSeller] = useState<Seller | undefined>(undefined);

    // Form State
    const [formData, setFormData] = useState<Partial<Seller>>({
        name: '', initials: '', email: '', phone: '', monthly_goal: 50000, active: true, hire_date: '', avatar_color: 'amber'
    });

    const handleNew = () => {
        setEditingSeller(undefined);
        setFormData({ name: '', initials: '', email: '', phone: '', monthly_goal: 50000, active: true, hire_date: new Date().toISOString().split('T')[0], avatar_color: 'amber' });
        setIsModalOpen(true);
    };

    const handleEdit = (seller: Seller) => {
        setEditingSeller(seller);
        setFormData({ ...seller });
        setIsModalOpen(true);
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.monthly_goal) return alert('Nome e Meta são obrigatórios');

        if (editingSeller) {
            updateSeller(editingSeller.id, formData);
        } else {
            // @ts-ignore
            addSeller(formData);
        }
        setIsModalOpen(false);
    };

    const handleToggleStatus = (seller: Seller) => {
        const activeLeads = leads.filter(l => l.seller_id === seller.id && ['Lead', 'Qualificado', 'Proposta Enviada', 'Negociação'].includes(l.current_stage)).length;

        if (seller.active && activeLeads > 0) {
            if (!confirm(`Este vendedor possui ${activeLeads} leads ativos. Deseja realmente desativá-lo? Recomenda-se reatribuir os leads.`)) return;
        }
        toggleSellerStatus(seller.id);
    };

    // Calculate quick stats for cards
    const getStats = (id: number) => {
        const sellerLeads = leads.filter(l => l.seller_id === id);
        const monthLeads = sellerLeads.filter(l => l.month_ref === new Date().toISOString().substring(0, 7)).length;
        const totalSales = sellerLeads.filter(l => l.current_stage === 'Fechado').length;
        return { monthLeads, totalSales };
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-end">
                <button onClick={handleNew} className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded-lg font-medium transition-colors">
                    <Plus className="h-4 w-4" />
                    Novo Vendedor
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sellers.map((seller) => {
                    const stats = getStats(seller.id);
                    return (
                        <Card key={seller.id} className={`border-zinc-800 bg-zinc-900/50 relative overflow-hidden group ${!seller.active && 'opacity-60 grayscale'}`}>
                            <div className={`absolute top-0 left-0 w-1 h-full bg-${seller.avatar_color}-500`} />
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`h-12 w-12 rounded-full bg-${seller.avatar_color}-500/20 text-${seller.avatar_color}-500 flex items-center justify-center font-bold text-lg`}>
                                            {seller.initials}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-white text-lg leading-tight">{seller.name}</h3>
                                            <Badge variant={seller.active ? 'success' : 'secondary'} className="mt-1 text-xs px-1.5 py-0">
                                                {seller.active ? 'Ativo' : 'Inativo'}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => handleEdit(seller)} className="p-2 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white"><Edit2 className="h-4 w-4" /></button>
                                        <button onClick={() => handleToggleStatus(seller)} className="p-2 hover:bg-zinc-800 rounded text-zinc-400 hover:text-red-400"><Power className="h-4 w-4" /></button>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Meta Mensal</span>
                                        <span className="text-white font-medium">R$ {seller.monthly_goal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Leads (Mês)</span>
                                        <span className="text-white font-medium">{stats.monthLeads}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Vendas Totais</span>
                                        <span className="text-white font-medium">{stats.totalSales}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Simple Modal for Edit/Add */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-md p-6 space-y-6 shadow-2xl">
                        <h2 className="text-xl font-bold text-white">{editingSeller ? 'Editar Vendedor' : 'Novo Vendedor'}</h2>

                        <form onSubmit={handleSave} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Nome Completo *</label>
                                <input required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.name}
                                    onChange={e => {
                                        const name = e.target.value;
                                        const initials = name.split(' ').map((n: string) => n[0]).slice(0, 2).join('').toUpperCase();
                                        setFormData({ ...formData, name, initials });
                                    }}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs text-zinc-400">Iniciais</label>
                                    <input className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                        value={formData.initials} onChange={e => setFormData({ ...formData, initials: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-zinc-400">Cor Avatar</label>
                                    <select className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                        value={formData.avatar_color} onChange={e => setFormData({ ...formData, avatar_color: e.target.value })}>
                                        <option value="amber">Amber</option>
                                        <option value="blue">Blue</option>
                                        <option value="emerald">Emerald</option>
                                        <option value="violet">Violet</option>
                                        <option value="rose">Rose</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Email</label>
                                <input className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Meta Mensal (R$) *</label>
                                <input type="number" required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.monthly_goal} onChange={e => setFormData({ ...formData, monthly_goal: Number(e.target.value) })} />
                            </div>

                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">Cancelar</button>
                                <button type="submit" className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded shadow-lg shadow-amber-500/20">Salvar Vendedor</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
