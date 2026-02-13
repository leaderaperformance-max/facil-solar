import React, { useState, useEffect } from 'react';
import { useData } from '@/contexts/DataContext';
import { Lead } from '@/data/types';
import { X, Save, PartyPopper } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

interface LeadDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    leadToEdit?: Lead;
}

export const LeadDrawer: React.FC<LeadDrawerProps> = ({ isOpen, onClose, leadToEdit }) => {
    const { addLead, updateLead, sellers, config } = useData();
    const [formData, setFormData] = useState<Partial<Lead>>({
        name: '',
        phone: '',
        email: '',
        company_name: '',
        city: '',
        state: 'PA',
        client_type: 'B2C',
        source: 'Google Ads',
        seller_id: 0, // Default select state
        entry_date: new Date().toISOString().split('T')[0],
        current_stage: 'Lead',
        proposal_value: 0,
        kwp: 0,
        closing_date: '',
        lost_reason: '',
        notes: ''
    });

    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        if (leadToEdit) {
            setFormData({ ...leadToEdit });
        } else {
            // Reset for new lead
            setFormData({
                name: '',
                phone: '',
                email: '',
                company_name: '',
                city: '',
                state: 'PA',
                client_type: 'B2C',
                source: 'Google Ads',
                seller_id: sellers.find(s => s.active)?.id || 0,
                entry_date: new Date().toISOString().split('T')[0],
                current_stage: 'Lead',
                proposal_value: 0,
                kwp: 0,
                closing_date: '',
                lost_reason: '',
                notes: ''
            });
        }
    }, [leadToEdit, isOpen, sellers]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Basic Validation
        if (!formData.name || !formData.phone || !formData.source) {
            alert('Preencha os campos obrigatórios (*)');
            return;
        }

        if (['Proposta Enviada', 'Negociação', 'Fechado'].includes(formData.current_stage || '') && (!formData.proposal_value || formData.proposal_value <= 0)) {
            alert('Valor do orçamento é obrigatório para este estágio');
            return;
        }

        if (formData.current_stage === 'Fechado' && !formData.closing_date) {
            alert('Data de fechamento é obrigatória');
            return;
        }

        if (formData.current_stage === 'Perdido' && !formData.lost_reason) {
            alert('Motivo da perda é obrigatório');
            return;
        }

        // Celebrate if Closed (and wasn't before)
        if (formData.current_stage === 'Fechado' && leadToEdit?.current_stage !== 'Fechado') {
            setShowConfetti(true);
            setTimeout(() => {
                saveData();
                setShowConfetti(false);
                onClose();
            }, 1000);
            return;
        }

        saveData();
        onClose();
    };

    const saveData = () => {
        if (leadToEdit) {
            updateLead(leadToEdit.id, formData);
        } else {
            // @ts-ignore - ID and timestamps handled by context
            addLead(formData);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-2xl bg-zinc-900 border-l border-zinc-800 h-full overflow-y-auto shadow-2xl animate-in slide-in-from-right duration-300">
                {/* Header */}
                <div className="sticky top-0 bg-zinc-900/95 backdrop-blur z-10 border-b border-zinc-800 p-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            {leadToEdit ? 'Editar Lead' : 'Novo Lead'}
                            {showConfetti && <PartyPopper className="h-6 w-6 text-emerald-500 animate-bounce" />}
                        </h2>
                        <p className="text-sm text-zinc-500">Preencha os dados da oportunidade</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors"><X className="h-6 w-6 text-zinc-400" /></button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-8">

                    {/* Section 1: Contact */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium text-amber-500 uppercase tracking-wider">Informações de Contato</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Nome do Cliente *</label>
                                <input required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Telefone *</label>
                                <input required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} placeholder="(00) 00000-0000" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Email</label>
                                <input className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Cidade *</label>
                                <input required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} />
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-zinc-800" />

                    {/* Section 2: Classification */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium text-amber-500 uppercase tracking-wider">Classificação</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Tipo de Cliente</label>
                                <div className="flex gap-2">
                                    <button type="button" onClick={() => setFormData({ ...formData, client_type: 'B2C' })}
                                        className={`flex-1 py-2 rounded text-sm font-medium border transition-colors ${formData.client_type === 'B2C' ? 'bg-amber-500 text-black border-amber-500' : 'bg-transparent text-zinc-400 border-zinc-700'}`}>
                                        Residencial (B2C)
                                    </button>
                                    <button type="button" onClick={() => setFormData({ ...formData, client_type: 'B2B' })}
                                        className={`flex-1 py-2 rounded text-sm font-medium border transition-colors ${formData.client_type === 'B2B' ? 'bg-blue-500 text-white border-blue-500' : 'bg-transparent text-zinc-400 border-zinc-700'}`}>
                                        Empresarial (B2B)
                                    </button>
                                </div>
                            </div>
                            {formData.client_type === 'B2B' && (
                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                    <label className="text-xs text-zinc-400">Nome da Empresa</label>
                                    <input className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                        value={formData.company_name} onChange={e => setFormData({ ...formData, company_name: e.target.value })} />
                                </div>
                            )}
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Fonte de Origem *</label>
                                <select required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.source} onChange={e => setFormData({ ...formData, source: e.target.value })}>
                                    {config.custom_sources.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Vendedor Responsável *</label>
                                <select required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.seller_id} onChange={e => setFormData({ ...formData, seller_id: Number(e.target.value) })}>
                                    <option value={0} disabled>Selecione...</option>
                                    {sellers.filter(s => s.active || s.id === leadToEdit?.seller_id).map(s => (
                                        <option key={s.id} value={s.id}>{s.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Data de Entrada</label>
                                <input type="date" required className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                    value={formData.entry_date} onChange={e => setFormData({ ...formData, entry_date: e.target.value })} />
                            </div>
                        </div>
                    </div>

                    <div className="h-px bg-zinc-800" />

                    {/* Section 3: Opportunity */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-medium text-amber-500 uppercase tracking-wider">Oportunidade</h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Estágio do Funil *</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {config.custom_stages.map(stage => (
                                        <button
                                            key={stage.name}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, current_stage: stage.name as any })}
                                            className={`p-2 rounded text-xs font-medium border transition-all ${formData.current_stage === stage.name
                                                ? `bg-${stage.color}-500/20 text-${stage.color}-400 border-${stage.color}-500`
                                                : 'bg-zinc-800/50 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                                                }`}
                                        >
                                            {stage.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs text-zinc-400">Valor da Proposta (R$)</label>
                                    <input type="number" className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                        value={formData.proposal_value} onChange={e => setFormData({ ...formData, proposal_value: Number(e.target.value) })} placeholder="0.00" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-zinc-400">Potência (kWp)</label>
                                    <input type="number" step="0.1" className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none"
                                        value={formData.kwp} onChange={e => setFormData({ ...formData, kwp: Number(e.target.value) })} placeholder="0.0" />
                                </div>
                            </div>

                            {formData.current_stage === 'Fechado' && (
                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 p-4 bg-emerald-500/10 rounded border border-emerald-500/20">
                                    <label className="text-xs text-emerald-400 font-bold">Data de Fechamento *</label>
                                    <input type="date" required className="w-full p-2 bg-zinc-900 border border-emerald-500/30 rounded text-white focus:border-emerald-500 outline-none"
                                        value={formData.closing_date} onChange={e => setFormData({ ...formData, closing_date: e.target.value })} />
                                </div>
                            )}

                            {formData.current_stage === 'Perdido' && (
                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 p-4 bg-red-500/10 rounded border border-red-500/20">
                                    <label className="text-xs text-red-400 font-bold">Motivo da Perda *</label>
                                    <select required className="w-full p-2 bg-zinc-900 border border-red-500/30 rounded text-white focus:border-red-500 outline-none"
                                        value={formData.lost_reason} onChange={e => setFormData({ ...formData, lost_reason: e.target.value })}>
                                        <option value="">Selecione...</option>
                                        <option value="Preço alto">Preço alto</option>
                                        <option value="Concorrente">Escolheu concorrente</option>
                                        <option value="Sem Retorno">Sem retorno / Ghosting</option>
                                        <option value="Reprovado">Financiamento Reprovado</option>
                                        <option value="Desistência">Desistiu da compra</option>
                                        <option value="Outro">Outro</option>
                                    </select>
                                </div>
                            )}

                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Observações</label>
                                <textarea rows={3} className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded text-white focus:border-amber-500 outline-none resize-none"
                                    value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} />
                            </div>

                            {/* Tags */}
                            <div className="space-y-2">
                                <label className="text-xs text-zinc-400">Etiquetas</label>
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        { id: 1, name: 'Quente', color: 'red' },
                                        { id: 2, name: 'Morno', color: 'orange' },
                                        { id: 3, name: 'Frio', color: 'blue' },
                                        { id: 4, name: 'Urgente', color: 'rose' },
                                    ].map(tag => {
                                        const isActive = (formData.tags || []).includes(tag.id);
                                        return (
                                            <button
                                                key={tag.id}
                                                type="button"
                                                onClick={() => {
                                                    const currentTags = formData.tags || [];
                                                    const newTags = isActive
                                                        ? currentTags.filter(t => t !== tag.id)
                                                        : [...currentTags, tag.id];
                                                    setFormData({ ...formData, tags: newTags });
                                                }}
                                                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${isActive
                                                        ? `bg-${tag.color}-500/20 text-${tag.color}-400 border-${tag.color}-500`
                                                        : 'bg-zinc-800 text-zinc-500 border-zinc-700 hover:border-zinc-500'
                                                    }`}
                                            >
                                                {tag.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </form>

                {/* Footer Buttons */}
                <div className="sticky bottom-0 bg-zinc-900 border-t border-zinc-800 p-6 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">Cancelar</button>
                    <button type="submit" onClick={handleSubmit} className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2">
                        <Save className="h-4 w-4" />
                        Salvar Lead
                    </button>
                </div>
            </div>
        </div>
    );
};
