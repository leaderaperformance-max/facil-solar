import React, { createContext, useContext, useState, useEffect } from 'react';
import { Lead, Seller, MarketingData, GlobalGoals, AppConfig, DataContextType } from '@/data/types';
import { leads as mockLeads, sellers as mockSellers, marketingData as mockMarketing } from '@/data/mock';

const DataContext = createContext<DataContextType | undefined>(undefined);

// BUMPED VERSION TO V2 TO FORCE CACHE REFRESH
const STORAGE_KEY = 'solar_command_data_v2';

const defaultGoals: GlobalGoals = {
    monthly_revenue: 1500000,
    monthly_sales_qty: 45,
    monthly_leads_qty: 800,
    target_win_rate: 15,
    max_cac: 250,
    target_cycle_days: 45
};

const defaultConfig: AppConfig = {
    filter_months_lookback: 5,
    currency: 'BRL',
    timezone: 'America/Sao_Paulo',
    custom_stages: [
        { name: 'Lead', color: 'slate', order: 1 },
        { name: 'Qualificado', color: 'blue', order: 2 },
        { name: 'Proposta Enviada', color: 'amber', order: 3 },
        { name: 'Negociação', color: 'orange', order: 4 },
        { name: 'Fechado', color: 'emerald', order: 5 },
        { name: 'Perdido', color: 'red', order: 6 }
    ],
    custom_sources: ['Google Ads', 'Meta Ads', 'Indication', 'Organic', 'Partners']
};

// Map mock data to new types (adapt structure)
// @ts-ignore
const mappedMockLeads: Lead[] = mockLeads.map(l => ({
    ...l,
    name: (l as any).lead_name, // Map lead_name to name
    state: 'PA', // Default mock state
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
}));

const mappedMockMarketing: MarketingData[] = mockMarketing.map(m => ({
    ...m,
    id: `${m.month_ref}-${m.channel}`
}));

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [sellers, setSellers] = useState<Seller[]>(mockSellers);
    const [marketing, setMarketing] = useState<MarketingData[]>(mappedMockMarketing);
    const [goals, setGoals] = useState<GlobalGoals>(defaultGoals);
    const [config, setConfig] = useState<AppConfig>(defaultConfig);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initial Load - Robust & Versioned
    useEffect(() => {
        try {
            // Clear old V1 cache if exists to prevent conflicts
            if (localStorage.getItem('solar_command_data_v1')) {
                console.log('Clearing old v1 data...');
                localStorage.removeItem('solar_command_data_v1');
            }

            const stored = localStorage.getItem(STORAGE_KEY);

            if (stored) {
                try {
                    const parsed = JSON.parse(stored);

                    // Basic Schema Validation
                    if (!parsed || typeof parsed !== 'object') {
                        throw new Error('Invalid stored data structure');
                    }

                    // Sanitize/Migrate data
                    const sanitizedLeads = (parsed.leads || []).map((l: any) => ({
                        ...l,
                        name: l.name || l.lead_name || 'Desconhecido', // Fallback for old data
                        state: l.state || 'PA'
                    }));

                    setLeads(sanitizedLeads);
                    setSellers(parsed.sellers && Array.isArray(parsed.sellers) ? parsed.sellers : []);
                    setMarketing(parsed.marketing || []);
                    setGoals(parsed.goals || defaultGoals);
                    setConfig(parsed.config || defaultConfig);

                    console.log('Data loaded successfully from local storage v2');
                } catch (e) {
                    console.error("Failed to parse stored data - resetting to mock", e);
                    // Corrupted data? Nuke it.
                    localStorage.removeItem(STORAGE_KEY);
                    initializeWithMock();
                }
            } else {
                console.log('No stored data found - initializing with mock');
                initializeWithMock();
            }
        } catch (fatalError) {
            console.error("Fatal error during data initialization", fatalError);
            initializeWithMock();
        } finally {
            // ALWAYS enable app, even if data loading failed
            setIsLoaded(true);
        }
    }, []);

    // Save to LocalStorage on change
    useEffect(() => {
        if (!isLoaded) return;

        try {
            const dataToSave = { leads, sellers, marketing, goals, config };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
        } catch (e) {
            console.error("Failed to access localStorage for saving", e);
        }
    }, [leads, sellers, marketing, goals, config, isLoaded]);

    const initializeWithMock = () => {
        setLeads(mappedMockLeads);
        setSellers(mockSellers);
        setMarketing(mappedMockMarketing);
        setGoals(defaultGoals);
        setConfig(defaultConfig);
    };

    // Actions
    const addLead = (leadData: Omit<Lead, 'id' | 'created_at' | 'updated_at' | 'month_ref'>) => {
        const newId = Math.max(...leads.map(l => l.id), 0) + 1;
        const now = new Date().toISOString();
        const monthRef = leadData.entry_date.substring(0, 7); // YYYY-MM

        const newLead: Lead = {
            ...leadData,
            id: newId,
            created_at: now,
            updated_at: now,
            month_ref: monthRef
        };
        setLeads(prev => [newLead, ...prev]);
    };

    const updateLead = (id: number, data: Partial<Lead>) => {
        setLeads(prev => prev.map(lead => {
            if (lead.id !== id) return lead;
            const updated = { ...lead, ...data, updated_at: new Date().toISOString() };
            if (data.entry_date) {
                updated.month_ref = data.entry_date.substring(0, 7);
            }
            return updated;
        }));
    };

    const deleteLead = (id: number) => {
        setLeads(prev => prev.filter(l => l.id !== id));
    };

    const addSeller = (sellerData: Omit<Seller, 'id'>) => {
        const newId = Math.max(...sellers.map(s => s.id), 0) + 1;
        setSellers(prev => [...prev, { ...sellerData, id: newId }]);
    };

    const updateSeller = (id: number, data: Partial<Seller>) => {
        setSellers(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
    };

    const toggleSellerStatus = (id: number) => {
        setSellers(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s));
    };

    const addMarketingData = (data: Omit<MarketingData, 'id'>) => {
        const id = `${data.month_ref}-${data.channel}`;
        if (marketing.some(m => m.id === id)) {
            console.warn("Duplicate marketing data entry");
            return;
        }
        setMarketing(prev => [...prev, { ...data, id }]);
    };

    const updateMarketingData = (id: string, data: Partial<MarketingData>) => {
        setMarketing(prev => prev.map(m => m.id === id ? { ...m, ...data } : m));
    };

    const deleteMarketingData = (id: string) => {
        setMarketing(prev => prev.filter(m => m.id !== id));
    };

    const updateGoals = (newGoals: Partial<GlobalGoals>) => {
        setGoals(prev => ({ ...prev, ...newGoals }));
    };

    const updateConfig = (newConfig: Partial<AppConfig>) => {
        setConfig(prev => ({ ...prev, ...newConfig }));
    };

    const resetData = () => {
        if (confirm("Tem certeza? Isso apagará todos os dados LOCAIS e restaurará o mock. Dados do Supabase não serão afetados nesta versão.")) {
            localStorage.removeItem(STORAGE_KEY);
            initializeWithMock();
            window.location.reload();
        }
    };

    const exportData = () => {
        const dataToSave = { leads, sellers, marketing, goals, config };
        const blob = new Blob([JSON.stringify(dataToSave, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `solar-command-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const importData = (jsonData: string): boolean => {
        try {
            const parsed = JSON.parse(jsonData);
            if (parsed.leads && parsed.sellers) {
                setLeads(parsed.leads);
                setSellers(parsed.sellers);
                setMarketing(parsed.marketing || []);
                setGoals(parsed.goals || defaultGoals);
                setConfig(parsed.config || defaultConfig);
                return true;
            }
            return false;
        } catch (e) {
            console.error("Import failed", e);
            return false;
        }
    };

    // Expose reset globally for emergency troubleshooting
    // @ts-ignore
    if (typeof window !== 'undefined') {
        // @ts-ignore
        window.resetApp = resetData;
    }

    if (!isLoaded) {
        // Optional: Return a loading spinner here if you want to block the whole app 
        // until data is ready. For now, we just let it render with empty state 
        // until useEffect fills it, minimizing "white screen" time.
        // But if Dashboard relies on data, might affect first render.
        // Given existing structure, Dashboard handles empty arrays gracefully.
    }

    return (
        <DataContext.Provider value={{
            leads, sellers, marketing, goals, config,
            addLead, updateLead, deleteLead,
            addSeller, updateSeller, toggleSellerStatus,
            addMarketingData, updateMarketingData, deleteMarketingData,
            updateGoals, updateConfig,
            resetData, exportData, importData
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
