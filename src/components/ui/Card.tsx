import React from 'react';
import { cn } from '@/lib/utils'; // We need to setup utils

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "rounded-xl border border-zinc-800/50 bg-zinc-900/50 backdrop-blur-sm shadow-sm",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ className, children, ...props }: CardProps) {
    return <div className={cn("p-6 pb-2", className)} {...props}>{children}</div>;
}

export function CardContent({ className, children, ...props }: CardProps) {
    return <div className={cn("p-6 pt-0", className)} {...props}>{children}</div>;
}
