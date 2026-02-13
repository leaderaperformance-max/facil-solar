import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Loader2, Save, Eye, EyeOff, User, Shield } from 'lucide-react';

interface SellerProfile {
    id: string;
    full_name: string | null;
    seller_id: number | null;
    seller_name: string | null;
    permissions: {
        tabs: {
            overview: boolean;
            funnel: boolean;
            team: boolean;
            marketing: boolean;
            data_management: boolean;
        };
        can_see_other_sellers: boolean;
        can_see_company_goals: boolean;
        can_export_data: boolean;
    };
}

const TAB_LABELS: Record<string, string> = {
    overview: 'Visão Geral',
    funnel: 'Funil & Canais',
    team: 'Equipe Comercial',
    marketing: 'Marketing',
    data_management: 'Gestão de Dados'
};

const EXTRA_PERMISSIONS: Record<string, string> = {
    can_see_other_sellers: 'Ver dados de outros vendedores',
    can_see_company_goals: 'Ver metas da empresa',
    can_export_data: 'Exportar dados'
};

export const PermissionsTab: React.FC = () => {
    const [sellerProfiles, setSellerProfiles] = useState<SellerProfile[]>([]);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [editPerms, setEditPerms] = useState<SellerProfile['permissions'] | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const fetchSellerProfiles = async () => {
        setIsLoading(true);
        const { data: profiles } = await supabase
            .from('profiles')
            .select('id, full_name, seller_id, permissions')
            .eq('role', 'seller')
            .order('full_name');

        if (profiles && profiles.length > 0) {
            // Fetch seller names
            const sellerIds = profiles.filter(p => p.seller_id).map(p => p.seller_id);
            const { data: sellers } = await supabase
                .from('sellers')
                .select('id, name')
                .in('id', sellerIds);

            const mapped: SellerProfile[] = profiles.map(p => ({
                ...p,
                seller_name: sellers?.find(s => s.id === p.seller_id)?.name || null
            }));
            setSellerProfiles(mapped);
        } else {
            setSellerProfiles([]);
        }
        setIsLoading(false);
    };

    useEffect(() => { fetchSellerProfiles(); }, []);

    const handleSelect = (profile: SellerProfile) => {
        setSelectedId(profile.id);
        setEditPerms(JSON.parse(JSON.stringify(profile.permissions)));
        setSaveSuccess(false);
    };

    const toggleTab = (tab: string) => {
        if (!editPerms) return;
        setEditPerms({
            ...editPerms,
            tabs: {
                ...editPerms.tabs,
                [tab]: !editPerms.tabs[tab as keyof typeof editPerms.tabs]
            }
        });
    };

    const toggleExtra = (key: string) => {
        if (!editPerms) return;
        setEditPerms({
            ...editPerms,
            [key]: !(editPerms as any)[key]
        });
    };

    const handleSave = async () => {
        if (!selectedId || !editPerms) return;
        setIsSaving(true);
        await supabase.from('profiles').update({ permissions: editPerms }).eq('id', selectedId);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
        setIsSaving(false);
        fetchSellerProfiles();
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-16">
                <Loader2 className="h-6 w-6 text-amber-500 animate-spin" />
            </div>
        );
    }

    const selectedProfile = sellerProfiles.find(p => p.id === selectedId);

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-white">Permissões por Vendedor</h3>
                <p className="text-sm text-zinc-500">Defina o que cada vendedor pode visualizar no painel</p>
            </div>

            {sellerProfiles.length === 0 ? (
                <Card className="border-zinc-800 bg-zinc-900/50 p-8 text-center">
                    <p className="text-zinc-500">Nenhum vendedor cadastrado. Cadastre usuários com perfil "Vendedor" primeiro.</p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Seller List */}
                    <div className="space-y-2">
                        <p className="text-xs text-zinc-500 uppercase font-medium mb-3">Selecione o vendedor</p>
                        {sellerProfiles.map(sp => (
                            <button
                                key={sp.id}
                                onClick={() => handleSelect(sp)}
                                className={`w-full text-left p-4 rounded-xl border transition-all ${selectedId === sp.id
                                        ? 'bg-amber-500/10 border-amber-500/30 text-white'
                                        : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${selectedId === sp.id ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-400'
                                        }`}>
                                        <User className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <div className="font-medium text-sm">{sp.full_name || 'Sem nome'}</div>
                                        {sp.seller_name && (
                                            <div className="text-xs text-zinc-500">Vendedor: {sp.seller_name}</div>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Permissions Editor */}
                    <div className="lg:col-span-2">
                        {!selectedProfile ? (
                            <Card className="border-zinc-800 bg-zinc-900/50 p-8 text-center">
                                <Shield className="h-8 w-8 text-zinc-700 mx-auto mb-3" />
                                <p className="text-zinc-500">Selecione um vendedor para editar suas permissões</p>
                            </Card>
                        ) : (
                            <Card className="border-zinc-800 bg-zinc-900/50">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-white font-medium">
                                            Permissões de <span className="text-amber-500">{selectedProfile.full_name}</span>
                                        </h4>
                                        <button
                                            onClick={handleSave}
                                            disabled={isSaving}
                                            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg font-medium text-sm transition-all ${saveSuccess
                                                    ? 'bg-emerald-500 text-white'
                                                    : 'bg-amber-500 hover:bg-amber-400 text-black'
                                                }`}
                                        >
                                            {isSaving ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                                            {saveSuccess ? 'Salvo!' : 'Salvar'}
                                        </button>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Tab Permissions */}
                                    <div>
                                        <p className="text-xs text-zinc-500 uppercase font-medium mb-3">Abas Visíveis</p>
                                        <div className="space-y-2">
                                            {editPerms && Object.entries(TAB_LABELS).map(([key, label]) => (
                                                <button
                                                    key={key}
                                                    onClick={() => toggleTab(key)}
                                                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${editPerms.tabs[key as keyof typeof editPerms.tabs]
                                                            ? 'bg-emerald-500/10 border-emerald-500/20'
                                                            : 'bg-zinc-800/50 border-zinc-700/50'
                                                        }`}
                                                >
                                                    <span className="text-sm text-white">{label}</span>
                                                    {editPerms.tabs[key as keyof typeof editPerms.tabs] ? (
                                                        <Eye className="h-4 w-4 text-emerald-400" />
                                                    ) : (
                                                        <EyeOff className="h-4 w-4 text-zinc-600" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Extra Permissions */}
                                    <div>
                                        <p className="text-xs text-zinc-500 uppercase font-medium mb-3">Permissões Extras</p>
                                        <div className="space-y-2">
                                            {editPerms && Object.entries(EXTRA_PERMISSIONS).map(([key, label]) => (
                                                <button
                                                    key={key}
                                                    onClick={() => toggleExtra(key)}
                                                    className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${(editPerms as any)[key]
                                                            ? 'bg-emerald-500/10 border-emerald-500/20'
                                                            : 'bg-zinc-800/50 border-zinc-700/50'
                                                        }`}
                                                >
                                                    <span className="text-sm text-white">{label}</span>
                                                    {(editPerms as any)[key] ? (
                                                        <Eye className="h-4 w-4 text-emerald-400" />
                                                    ) : (
                                                        <EyeOff className="h-4 w-4 text-zinc-600" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
