import React, { useState, useMemo } from 'react';
import { Sun, LogOut, LayoutDashboard, Users, Filter, BarChart3, Database, ShieldCheck, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { OverviewTab } from './tabs/OverviewTab';
import { FunnelTab } from './tabs/FunnelTab';
import { TeamTab } from './tabs/TeamTab';
import { MarketingTab } from './tabs/MarketingTab';
import { DataManagementTab } from './tabs/DataManagementTab';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useAuth } from '@/contexts/AuthContext';
import { UsersTab } from '@/components/Admin/UsersTab';
import { PermissionsTab } from '@/components/Admin/PermissionsTab';
import { KanbanTab } from './tabs/kanban/KanbanTab';

const Dashboard: React.FC = () => {
    const { profile, isAdmin, signOut } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [adminTab, setAdminTab] = useState<'users' | 'permissions'>('users');
    const [filters, setFilters] = useState({
        period: 'all',
        sellerId: 'all',
        source: 'all',
        clientType: 'all'
    });

    const { filteredLeads, metrics, sellers, availableMonths, goals, config } = useDashboardData(filters);

    // Pass data to tabs
    const dashboardData = {
        metrics,
        filteredLeads,
        sellers,
        goals // Pass goals if needed
    };

    const allNavItems = [
        { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard },
        { id: 'kanban', label: 'Pipeline', icon: LayoutGrid },
        { id: 'funnel', label: 'Funil & Canais', icon: Filter },
        { id: 'team', label: 'Equipe Comercial', icon: Users },
        { id: 'marketing', label: 'Marketing', icon: BarChart3 },
        { id: 'data', label: 'Gestão de Dados', icon: Database },
    ];

    // Filter tabs based on permissions (admin sees all)
    const navItems = useMemo(() => {
        if (isAdmin) return [...allNavItems, { id: 'admin', label: 'Admin', icon: ShieldCheck }];
        if (!profile?.permissions?.tabs) return allNavItems;
        const tabMap: Record<string, string> = {
            overview: 'overview', funnel: 'funnel', team: 'team',
            marketing: 'marketing', data_management: 'data'
        };
        return allNavItems.filter(item => {
            const permKey = Object.entries(tabMap).find(([, v]) => v === item.id)?.[0];
            if (!permKey) return true;
            return profile.permissions.tabs[permKey as keyof typeof profile.permissions.tabs];
        });
    }, [isAdmin, profile]);

    return (
        <div className="min-h-screen bg-zinc-950 font-sans text-zinc-50 selection:bg-amber-500/30">

            {/* Sticky Header */}
            <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-zinc-950/60">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">

                    {/* Logo / Brand */}
                    <div className="flex items-center gap-2">
                        <div className="bg-gradient-to-br from-amber-400 to-orange-600 rounded-lg p-2 shadow-lg shadow-amber-500/20">
                            <Sun className="h-6 w-6 text-black" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-white leading-none">
                                Solar<span className="text-amber-500">Command</span>
                            </h1>
                            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">Dashboard Comercial</span>
                        </div>
                    </div>

                    {/* Navigation Tabs (Desktop) */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={cn(
                                        "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2",
                                        isActive
                                            ? "bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/10 scale-105"
                                            : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                                    )}
                                >
                                    <Icon className={cn("h-4 w-4", isActive ? "text-zinc-900" : "text-zinc-400")} />
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>

                    {/* User Profile / Logout */}
                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex flex-col items-end mr-2">
                            <span className="text-sm font-medium text-white">{profile?.full_name || 'Usuário'}</span>
                            <Badge variant="outline" className="text-[10px] h-5 py-0 border-amber-500/30 text-amber-500 bg-amber-500/5">
                                {isAdmin ? 'Admin' : 'Vendedor'}
                            </Badge>
                        </div>
                        <button onClick={signOut} className="p-2 hover:bg-zinc-900 rounded-lg text-zinc-500 hover:text-red-400 transition-colors" title="Sair">
                            <LogOut className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Filters Bar (Only show if NOT in Data Management tab) */}
                {activeTab !== 'data' && (
                    <div className="border-t border-zinc-800 bg-zinc-925/50">
                        <div className="container mx-auto px-4 py-3 flex flex-wrap gap-4 items-center">

                            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                                <Filter className="h-3 w-3" />
                                Filtros
                            </div>

                            <div className="h-6 w-px bg-zinc-800 mx-1 hidden md:block" />

                            {/* Period Filter */}
                            <select
                                className="bg-zinc-900 border border-zinc-700 text-sm rounded-md px-3 py-1.5 focus:border-amber-500 outline-none text-zinc-300"
                                value={filters.period}
                                onChange={(e) => setFilters(prev => ({ ...prev, period: e.target.value }))}
                            >
                                <option value="all">Todo o Período</option>
                                {availableMonths.map(m => <option key={m} value={m}>{m}</option>)}
                            </select>

                            {/* Seller Filter */}
                            <select
                                className="bg-zinc-900 border border-zinc-700 text-sm rounded-md px-3 py-1.5 focus:border-amber-500 outline-none text-zinc-300"
                                value={filters.sellerId}
                                onChange={(e) => setFilters(prev => ({ ...prev, sellerId: e.target.value }))}
                            >
                                <option value="all">Todos Vendedores</option>
                                {sellers.filter(s => s.active).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>

                            {/* Source Filter */}
                            <select
                                className="bg-zinc-900 border border-zinc-700 text-sm rounded-md px-3 py-1.5 focus:border-amber-500 outline-none text-zinc-300"
                                value={filters.source}
                                onChange={(e) => setFilters(prev => ({ ...prev, source: e.target.value }))}
                            >
                                <option value="all">Todas Origens</option>
                                {config.custom_sources.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>

                            {/* Type Filter */}
                            <select
                                className="bg-zinc-900 border border-zinc-700 text-sm rounded-md px-3 py-1.5 focus:border-amber-500 outline-none text-zinc-300"
                                value={filters.clientType}
                                onChange={(e) => setFilters(prev => ({ ...prev, clientType: e.target.value }))}
                            >
                                <option value="all">Todos Tipos (B2B/B2C)</option>
                                <option value="B2C">Residencial (B2C)</option>
                                <option value="B2B">Empresarial (B2B)</option>
                            </select>

                            <div className="ml-auto flex items-center gap-2 text-xs text-zinc-500">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                Dados em tempo real
                            </div>

                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 pb-32 flex-1 flex flex-col min-h-0">
                {activeTab === 'overview' && <OverviewTab data={dashboardData} />}
                {activeTab === 'kanban' && <div className="flex-1 min-h-[600px]"><KanbanTab /></div>}
                {activeTab === 'funnel' && <FunnelTab data={dashboardData} />}
                {activeTab === 'team' && <TeamTab data={dashboardData} />}
                {activeTab === 'marketing' && <MarketingTab data={dashboardData} />}
                {activeTab === 'data' && <DataManagementTab />}
                {activeTab === 'admin' && isAdmin && (
                    <div className="space-y-6">
                        {/* Admin Sub-tabs */}
                        <div className="flex gap-2">
                            <button
                                onClick={() => setAdminTab('users')}
                                className={cn(
                                    'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                    adminTab === 'users' ? 'bg-amber-500 text-black' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                                )}
                            >
                                Usuários
                            </button>
                            <button
                                onClick={() => setAdminTab('permissions')}
                                className={cn(
                                    'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                                    adminTab === 'permissions' ? 'bg-amber-500 text-black' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                                )}
                            >
                                Permissões
                            </button>
                        </div>
                        {adminTab === 'users' && <UsersTab />}
                        {adminTab === 'permissions' && <PermissionsTab />}
                    </div>
                )}
            </main>

        </div>
    );
};

export default Dashboard;
