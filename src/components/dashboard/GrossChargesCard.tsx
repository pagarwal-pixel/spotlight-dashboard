"use client";

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GrossChargesSegment {
    name: string;
    value: number;
    percent: number;
    color: string;
}

interface GrossChargesCardProps {
    totalBilled: number;
    averageDailyRevenue: number;
    segments: GrossChargesSegment[];
    trend: number[];
    target: number;
    status: 'on-track' | 'warning' | 'off-target';
    onClick?: () => void;
    isActive?: boolean;
}

export const GrossChargesCard: React.FC<GrossChargesCardProps> = ({
    totalBilled,
    averageDailyRevenue,
    segments,
    status,
    onClick,
    isActive = false,
}) => {
    const statusColors = {
        'on-track': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
        'warning': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
        'off-target': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    };

    const statusConfig = statusColors[status];

    return (
        <div
            className={cn(
                "metric-card p-6 cursor-pointer group relative h-full flex flex-col transition-all duration-200",
                isActive && "ring-2 ring-indigo-500 shadow-lg shadow-indigo-100 bg-indigo-50/30"
            )}
            onClick={onClick}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                    <h3 className="text-base font-semibold text-slate-900">Gross Charges Overview</h3>
                </div>
                <span className={cn(
                    "status-badge",
                    statusConfig.bg,
                    statusConfig.text,
                    statusConfig.border
                )}>
                    {status === 'on-track' ? 'On Track' : status === 'warning' ? 'Warning' : 'Off Target'}
                </span>
            </div>

            {/* Big Number */}
            <div className="mb-2">
                <span className="text-6xl font-bold tracking-tight tabular-nums text-slate-900">
                    ${(totalBilled / 1000).toFixed(0)}K
                </span>
            </div>
            <div className="text-xs text-slate-500 mb-1">Total Gross Charges</div>
            <div className="text-xs text-slate-400 mb-6">ADR: ${(averageDailyRevenue / 1000).toFixed(1)}K / day</div>

            {/* Stacked Bar */}
            <div className="mb-4">
                <div className="segment-bar" style={{ height: '28px' }}>
                    {segments.map((segment, idx) => (
                        <div
                            key={idx}
                            style={{
                                width: `${segment.percent}%`,
                                backgroundColor: segment.color,
                            }}
                            className="relative group/segment"
                            title={`${segment.name}: ${segment.percent}%`}
                        />
                    ))}
                </div>
            </div>

            {/* Segment Breakdown */}
            <div className="grid grid-cols-3 gap-3 mb-6">
                {segments.map((segment, idx) => (
                    <div key={idx} className="text-center">
                        <div className="text-xs text-slate-500 mb-1">{segment.name}</div>
                        <div className="text-base font-bold text-slate-900 tabular-nums">
                            ${(segment.value / 1000).toFixed(0)}K
                        </div>
                        <div className="text-xs text-slate-400">{segment.percent}%</div>
                    </div>
                ))}
            </div>

            {/* Footer Note - pushes to bottom with flex-grow */}
            <div className="flex-grow flex items-end">
                <div className="w-full">
                    <div className="text-xs text-slate-400 text-center pb-3 border-b border-slate-100 mb-3">
                        All gross charges resolve as collected, adjusted, or outstanding AR
                    </div>

                    {/* Drilldown hint */}
                    <div className="drilldown-hint flex items-center justify-center gap-1 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>View Details</span>
                        <ChevronRight size={14} />
                    </div>
                </div>
            </div>
        </div>
    );
};
