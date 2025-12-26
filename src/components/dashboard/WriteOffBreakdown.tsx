"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface WriteOffCategory {
    category: string;
    value: number;
    percent: number;
    avoidable: boolean;
}

interface WriteOffBreakdownProps {
    categories: WriteOffCategory[];
    collectible: { value: number; percent: number };
    discretionary: { value: number; percent: number };
    className?: string;
}

export const WriteOffBreakdown: React.FC<WriteOffBreakdownProps> = ({
    categories,
    collectible,
    discretionary,
    className,
}) => {
    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
            notation: 'compact',
        }).format(val);

    const total = collectible.value + discretionary.value;
    const sortedCategories = [...categories].sort((a, b) => b.value - a.value);

    return (
        <div className={cn("metric-card p-5", className)}>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-4">
                Write-Off Analysis
            </h3>

            {/* Collectible vs Discretionary Summary */}
            <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-red-50 rounded-lg p-4 border border-red-100">
                    <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle size={14} className="text-red-500" />
                        <span className="text-xs font-medium text-red-700">Avoidable</span>
                    </div>
                    <span className="text-2xl font-bold text-red-700 tabular-nums">
                        {formatCurrency(collectible.value)}
                    </span>
                    <span className="text-xs text-red-500 block mt-0.5">
                        {collectible.percent}% of write-offs
                    </span>
                </div>

                <div className="flex-1 bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                        <CheckCircle size={14} className="text-slate-500" />
                        <span className="text-xs font-medium text-slate-600">Non-Avoidable</span>
                    </div>
                    <span className="text-2xl font-bold text-slate-700 tabular-nums">
                        {formatCurrency(discretionary.value)}
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5">
                        {discretionary.percent}% of write-offs
                    </span>
                </div>
            </div>

            {/* Category Breakdown */}
            <div className="space-y-2">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    By Category
                </span>

                {sortedCategories.map((cat) => (
                    <div
                        key={cat.category}
                        className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0"
                    >
                        {/* Avoidable indicator */}
                        <div className={cn(
                            "w-2 h-2 rounded-full flex-shrink-0",
                            cat.avoidable ? "bg-red-400" : "bg-slate-300"
                        )} />

                        {/* Category name */}
                        <span className={cn(
                            "text-sm flex-1",
                            cat.avoidable ? "text-red-700 font-medium" : "text-slate-600"
                        )}>
                            {cat.category}
                        </span>

                        {/* Value */}
                        <span className="text-sm font-semibold text-slate-900 tabular-nums">
                            {formatCurrency(cat.value)}
                        </span>

                        {/* Percentage */}
                        <span className="text-xs text-slate-400 w-12 text-right tabular-nums">
                            {cat.percent.toFixed(1)}%
                        </span>
                    </div>
                ))}
            </div>

            {/* Total */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Total Write-Offs</span>
                <span className="text-lg font-bold text-slate-900 tabular-nums">
                    {formatCurrency(total)}
                </span>
            </div>
        </div>
    );
};
