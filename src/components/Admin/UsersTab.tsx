import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { UserPlus, Shield, ShieldCheck, Loader2, Trash2, Mail } from 'lucide-react';

interface UserProfile {
    id: string;
    role: 'admin' | 'seller';
    full_name: string | null;
    seller_id: number | null;
    created_at: string;
}

interface SellerOption {
    id: number;
    name: string;
}

export const UsersTab: React.FC = () => {
    const [users, setUsers] = useState<UserProfile[]>([]);
    const [sellers, setSellers] = useState<SellerOption[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showInvite, setShowInvite] = useState(false);

    // Invite form
    const [inviteEmail, setInviteEmail] = useState('');
    const [invitePassword, setInvitePassword] = useState('');
    const [inviteName, setInviteName] = useState('');
    const [inviteRole, setInviteRole] = useState<'admin' | 'seller'>('seller');
    const [inviteSellerId, setInviteSellerId] = useState<number | ''>('');
    const [inviteLoading, setInviteLoading] = useState(false);
    const [inviteError, setInviteError] = useState('');
    const [inviteSuccess, setInviteSuccess] = useState('');

    const fetchData = async () => {
        setIsLoading(true);
        const [usersRes, sellersRes] = await Promise.all([
            supabase.from('profiles').select('*').order('created_at', { ascending: false }),
            supabase.from('sellers').select('id, name').order('name')
        ]);
        if (usersRes.data) setUsers(usersRes.data);
        if (sellersRes.data) setSellers(sellersRes.data);
        setIsLoading(false);
    };

    useEffect(() => { fetchData(); }, []);

    const handleInvite = async (e: React.FormEvent) => {
        e.preventDefault();
        setInviteError('');
        setInviteSuccess('');
        setInviteLoading(true);

        try {
            // Get current session for auth header
            const { data: { session: currentSession } } = await supabase.auth.getSession();
            if (!currentSession) {
                setInviteError('Sessão expirada. Faça login novamente.');
                setInviteLoading(false);
                return;
            }

            // Call edge function to create user with auto-confirmed email
            const res = await fetch(
                `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-create-user`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${currentSession.access_token}`,
                    },
                    body: JSON.stringify({
                        email: inviteEmail,
                        password: invitePassword,
                        full_name: inviteName,
                        role: inviteRole,
                        seller_id: inviteSellerId || null
                    })
                }
            );

            const result = await res.json();

            if (!res.ok) {
                setInviteError(result.error || 'Erro ao criar usuário');
                setInviteLoading(false);
                return;
            }

            setInviteSuccess(`Usuário ${inviteEmail} criado com sucesso!`);
            setInviteEmail('');
            setInvitePassword('');
            setInviteName('');
            setInviteRole('seller');
            setInviteSellerId('');
            fetchData();
        } catch (err) {
            setInviteError('Erro de rede. Tente novamente.');
        }

        setInviteLoading(false);
    };

    const handleRoleChange = async (userId: string, newRole: 'admin' | 'seller') => {
        await supabase.from('profiles').update({ role: newRole }).eq('id', userId);
        fetchData();
    };

    const handleSellerLink = async (userId: string, sellerId: number | null) => {
        await supabase.from('profiles').update({ seller_id: sellerId }).eq('id', userId);
        fetchData();
    };

    const getSellerName = (sellerId: number | null) => {
        if (!sellerId) return '-';
        return sellers.find(s => s.id === sellerId)?.name || '-';
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-16">
                <Loader2 className="h-6 w-6 text-amber-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-white">Usuários ({users.length})</h3>
                    <p className="text-sm text-zinc-500">Gerencie os acessos ao sistema</p>
                </div>
                <button
                    onClick={() => setShowInvite(!showInvite)}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-4 py-2 rounded-lg font-medium transition-colors"
                >
                    <UserPlus className="h-4 w-4" />
                    Novo Usuário
                </button>
            </div>

            {/* Invite Form */}
            {showInvite && (
                <Card className="border-amber-500/20 bg-zinc-900/80">
                    <CardHeader>
                        <h4 className="text-white font-medium flex items-center gap-2">
                            <Mail className="h-4 w-4 text-amber-500" />
                            Cadastrar Novo Usuário
                        </h4>
                    </CardHeader>
                    <CardContent>
                        {inviteError && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-lg mb-4 text-sm">
                                {inviteError}
                            </div>
                        )}
                        {inviteSuccess && (
                            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2 rounded-lg mb-4 text-sm">
                                {inviteSuccess}
                            </div>
                        )}
                        <form onSubmit={handleInvite} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-zinc-400 mb-1">Nome Completo</label>
                                <input
                                    type="text" required value={inviteName}
                                    onChange={e => setInviteName(e.target.value)}
                                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                                    placeholder="Nome do usuário"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-zinc-400 mb-1">Email</label>
                                <input
                                    type="email" required value={inviteEmail}
                                    onChange={e => setInviteEmail(e.target.value)}
                                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                                    placeholder="email@exemplo.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-zinc-400 mb-1">Senha Inicial</label>
                                <input
                                    type="password" required minLength={6} value={invitePassword}
                                    onChange={e => setInvitePassword(e.target.value)}
                                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                                    placeholder="Mínimo 6 caracteres"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-zinc-400 mb-1">Perfil</label>
                                <select
                                    value={inviteRole}
                                    onChange={e => setInviteRole(e.target.value as 'admin' | 'seller')}
                                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                                >
                                    <option value="seller">Vendedor</option>
                                    <option value="admin">Administrador</option>
                                </select>
                            </div>
                            {inviteRole === 'seller' && (
                                <div>
                                    <label className="block text-sm text-zinc-400 mb-1">Vincular ao Vendedor</label>
                                    <select
                                        value={inviteSellerId}
                                        onChange={e => setInviteSellerId(e.target.value ? Number(e.target.value) : '')}
                                        className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="">Selecione...</option>
                                        {sellers.map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            <div className="flex items-end">
                                <button
                                    type="submit" disabled={inviteLoading}
                                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
                                >
                                    {inviteLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
                                    Cadastrar
                                </button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* Users Table */}
            <Card className="border-zinc-800 bg-zinc-900/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-400 uppercase bg-zinc-900/50 border-b border-zinc-800">
                            <tr>
                                <th className="px-6 py-3">Usuário</th>
                                <th className="px-6 py-3">Perfil</th>
                                <th className="px-6 py-3">Vendedor Vinculado</th>
                                <th className="px-6 py-3">Criado em</th>
                                <th className="px-6 py-3 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/50">
                            {users.map(u => (
                                <tr key={u.id} className="hover:bg-zinc-800/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className="font-medium text-white">{u.full_name || 'Sem nome'}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={u.role}
                                            onChange={e => handleRoleChange(u.id, e.target.value as 'admin' | 'seller')}
                                            className="bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-amber-500"
                                        >
                                            <option value="admin">Admin</option>
                                            <option value="seller">Vendedor</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={u.seller_id || ''}
                                            onChange={e => handleSellerLink(u.id, e.target.value ? Number(e.target.value) : null)}
                                            className="bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-amber-500"
                                        >
                                            <option value="">Nenhum</option>
                                            {sellers.map(s => (
                                                <option key={s.id} value={s.id}>{s.name}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-400">
                                        {new Date(u.created_at).toLocaleDateString('pt-BR')}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Badge variant={u.role === 'admin' ? 'warning' : 'default'}>
                                            {u.role === 'admin' ? (
                                                <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Admin</span>
                                            ) : (
                                                <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> Vendedor</span>
                                            )}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-zinc-500">
                                        Nenhum usuário cadastrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};
