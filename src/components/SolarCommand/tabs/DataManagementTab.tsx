import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { LeadsSubTab } from './sub-tabs/LeadsSubTab';
import { SellersSubTab } from './sub-tabs/SellersSubTab';
import { MarketingSubTab } from './sub-tabs/MarketingSubTab';
import { GoalsSubTab } from './sub-tabs/GoalsSubTab';
import { FileDown, FileUp, Trash2 } from 'lucide-react';
import { useData } from '@/contexts/DataContext';

export const DataManagementTab: React.FC = () => {
    const [activetab, setActiveTab] = useState<'leads' | 'sellers' | 'marketing' | 'goals'>('leads');
    const { resetData, importData, exportData } = useData(); // we'll need to add exportData to context

    const handleExport = () => {
        const dataStr = localStorage.getItem('solar_command_data_v1');
        if (!dataStr) return;

        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `solar-command-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';
        input.onchange = (e: any) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result && typeof event.target.result === 'string') {
                    if (importData(event.target.result)) {
                        alert('Dados importados com sucesso!');
                    } else {
                        alert('Erro ao importar dados. Verifique o arquivo.');
                    }
                }
            };
            reader.readAsText(file);
        };
        input.click();
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header / Global Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex bg-zinc-900/50 p-1 rounded-lg border border-zinc-800 self-start">
                    <button
                        onClick={() => setActiveTab('leads')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activetab === 'leads' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                    >
                        Leads & Oportunidades
                    </button>
                    <button
                        onClick={() => setActiveTab('sellers')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activetab === 'sellers' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                    >
                        Vendedores
                    </button>
                    <button
                        onClick={() => setActiveTab('marketing')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activetab === 'marketing' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                    >
                        Marketing
                    </button>
                    <button
                        onClick={() => setActiveTab('goals')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activetab === 'goals' ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                    >
                        Metas
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={handleExport} className="p-2 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors" title="Exportar Dados">
                        <FileDown className="h-5 w-5" />
                    </button>
                    <button onClick={handleImport} className="p-2 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors" title="Importar Dados">
                        <FileUp className="h-5 w-5" />
                    </button>
                    <button onClick={resetData} className="p-2 text-red-500 hover:text-red-400 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-red-500/10 transition-colors" title="Limpar Dados">
                        <Trash2 className="h-5 w-5" />
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[500px]">
                {activetab === 'leads' && <LeadsSubTab />}
                {activetab === 'sellers' && <SellersSubTab />}
                {activetab === 'marketing' && <MarketingSubTab />}
                {activetab === 'goals' && <GoalsSubTab />}
            </div>
        </div>
    );
};
