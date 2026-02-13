import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

interface AdminRouteProps {
    children: React.ReactNode;
    fallback?: React.ReactNode;
}

export const AdminRoute: React.FC<AdminRouteProps> = ({ children, fallback }) => {
    const { isAdmin } = useAuth();

    if (!isAdmin) {
        return fallback ? (
            <>{fallback}</>
        ) : (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="text-4xl mb-3">🔒</div>
                    <h2 className="text-xl font-bold text-white mb-2">Acesso Restrito</h2>
                    <p className="text-zinc-500 text-sm">Você não tem permissão para acessar esta área.</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
};
