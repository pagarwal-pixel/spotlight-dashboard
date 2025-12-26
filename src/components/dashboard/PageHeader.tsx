"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Calendar, Building2, ChevronDown } from 'lucide-react';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    clientName?: string;
    period?: string;
    onPeriodChange?: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
    title,
    subtitle,
    clientName = "Demo Healthcare System",
    period = "December 2024",
    onPeriodChange,
}) => {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
                {/* Client context */}
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                    <Building2 size={14} />
                    <span>{clientName}</span>
                </div>

                {/* Title */}
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                    {title}
                </h1>

                {subtitle && (
                    <p className="text-slate-500 mt-1 max-w-2xl">{subtitle}</p>
                )}
            </div>

            {/* Period Selector */}
            <button
                onClick={onPeriodChange}
                className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200",
                    "bg-white hover:bg-slate-50 transition-colors text-sm font-medium",
                    "focus:outline-none focus:ring-2 focus:ring-primary/20"
                )}
            >
                <Calendar size={16} className="text-slate-400" />
                <span className="text-slate-700">{period}</span>
                <ChevronDown size={14} className="text-slate-400" />
            </button>
        </div>
    );
};
