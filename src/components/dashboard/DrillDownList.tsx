"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

interface DrillDownItem {
    name: string;
    value: number;
    percent: number;
    highlight?: boolean;
}

interface DrillDownListProps {
    title: string;
    items: DrillDownItem[];
    formatValue?: (val: number) => string;
    onItemClick?: (item: DrillDownItem) => void;
    maxItems?: number;
    className?: string;
}

export const DrillDownList: React.FC<DrillDownListProps> = ({
    title,
    items,
    formatValue = (val) => `$${(val / 1000).toFixed(0)}K`,
    onItemClick,
    maxItems = 5,
    className,
}) => {
    const displayItems = items.slice(0, maxItems);
    const remaining = items.length - maxItems;

    return (
        <div className={cn("metric-card p-5", className)}>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-4">{title}</h3>

            <div className="space-y-3">
                {displayItems.map((item, index) => (
                    <div
                        key={item.name}
                        className={cn(
                            "flex items-center gap-3 group cursor-pointer",
                            onItemClick && "hover:bg-slate-50 -mx-2 px-2 py-1 rounded-lg transition-colors"
                        )}
                        onClick={() => onItemClick?.(item)}
                    >
                        {/* Rank indicator */}
                        <span className="text-xs font-medium text-slate-400 w-4">{index + 1}</span>

                        {/* Progress bar */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                                <span className={cn(
                                    "text-sm font-medium",
                                    item.highlight ? "text-red-600" : "text-slate-700"
                                )}>
                                    {item.name}
                                </span>
                                <span className="text-sm font-semibold text-slate-900 tabular-nums">
                                    {formatValue(item.value)}
                                </span>
                            </div>
                            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all duration-500",
                                        item.highlight ? "bg-red-400" : "bg-primary/60"
                                    )}
                                    style={{ width: `${item.percent}%` }}
                                />
                            </div>
                        </div>

                        {/* Percentage */}
                        <span className="text-xs font-medium text-slate-400 w-12 text-right tabular-nums">
                            {item.percent.toFixed(1)}%
                        </span>

                        {/* Chevron */}
                        {onItemClick && (
                            <ChevronRight
                                size={14}
                                className="text-slate-300 group-hover:text-primary transition-colors"
                            />
                        )}
                    </div>
                ))}
            </div>

            {remaining > 0 && (
                <button className="mt-4 text-xs text-primary font-medium hover:underline">
                    +{remaining} more items
                </button>
            )}
        </div>
    );
};
