"use client";

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface SegmentData {
    name: string;
    value: number;
    percent: number;
    color: string;
}

interface RevenueWaterfallProps {
    totalBilled: number;
    segments: SegmentData[];
    title?: string;
    showToggle?: boolean;
}

export const RevenueWaterfall: React.FC<RevenueWaterfallProps> = ({
    totalBilled,
    segments,
    title = "Revenue Disposition",
    showToggle = true,
}) => {
    const [displayMode, setDisplayMode] = useState<'currency' | 'percent'>('currency');

    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
            notation: 'compact',
            compactDisplay: 'short'
        }).format(val);

    const formatPercent = (val: number) => `${val.toFixed(1)}%`;

    return (
        <div className="metric-card p-6">
            {/* Header with Toggle */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Total Billed: <span className="font-semibold text-slate-700">{formatCurrency(totalBilled)}</span>
                    </p>
                </div>

                {showToggle && (
                    <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
                        <button
                            onClick={() => setDisplayMode('currency')}
                            className={cn(
                                "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                                displayMode === 'currency'
                                    ? "bg-white text-slate-900 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700"
                            )}
                        >
                            $
                        </button>
                        <button
                            onClick={() => setDisplayMode('percent')}
                            className={cn(
                                "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                                displayMode === 'percent'
                                    ? "bg-white text-slate-900 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700"
                            )}
                        >
                            %
                        </button>
                    </div>
                )}
            </div>

            {/* Stacked Bar - High Data-to-Ink Ratio */}
            <div className="segment-bar mb-6">
                {segments.map((segment, index) => (
                    <div
                        key={segment.name}
                        style={{
                            width: `${segment.percent}%`,
                            backgroundColor: segment.color,
                        }}
                        className="h-full relative group cursor-pointer"
                        title={`${segment.name}: ${formatCurrency(segment.value)} (${segment.percent}%)`}
                    >
                        {/* Tooltip on hover */}
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {segment.name}: {formatCurrency(segment.value)}
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend - Clean typography */}
            <div className="grid grid-cols-3 gap-4">
                {segments.map((segment) => (
                    <div key={segment.name} className="flex items-start gap-3">
                        <div
                            className="w-3 h-3 rounded-sm mt-0.5 flex-shrink-0"
                            style={{ backgroundColor: segment.color }}
                        />
                        <div>
                            <span className="text-xs text-slate-500 block">{segment.name}</span>
                            <span className="text-lg font-semibold text-slate-900 tabular-nums">
                                {displayMode === 'currency' ? formatCurrency(segment.value) : formatPercent(segment.percent)}
                            </span>
                            <span className="text-xs text-slate-400 block">
                                {displayMode === 'currency' ? formatPercent(segment.percent) : formatCurrency(segment.value)}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
