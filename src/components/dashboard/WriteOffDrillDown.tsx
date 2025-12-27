"use client";

import React from 'react';
import { AlertTriangle, PieChart, DollarSign } from 'lucide-react';

interface WriteOffCategory {
    category: string;
    value: number;
    percent: number;
    avoidable: boolean;
}

interface WriteOffDrillDownProps {
    categories: WriteOffCategory[];
    collectible: { value: number; percent: number };
    discretionary: { value: number; percent: number };
    totalWriteOffs: number;
}

export const WriteOffDrillDown: React.FC<WriteOffDrillDownProps> = ({
    categories,
    collectible,
    discretionary,
    totalWriteOffs,
}) => {
    // Sort categories by value descending
    const sortedCategories = [...categories].sort((a, b) => b.value - a.value);

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={16} className="text-red-600" />
                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                    Write-Off Rate Primary Drivers
                </h2>
            </div>

            {/* Two Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Collectible vs Discretionary Card */}
                <div className="metric-card p-6 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-center gap-2 mb-4">
                        <div className="p-2 rounded-lg bg-amber-50">
                            <PieChart size={18} className="text-amber-600" />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-600">Collectible vs Discretionary</h3>
                    </div>

                    {/* Value */}
                    <div className="mb-4">
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-bold text-slate-900 tabular-nums">
                                ${(totalWriteOffs / 1000).toFixed(0)}K
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Total write-offs</p>
                    </div>

                    {/* Stacked Bar */}
                    <div className="mb-4">
                        <div className="segment-bar h-8 rounded-lg overflow-hidden">
                            <div
                                style={{ width: `${collectible.percent}%`, backgroundColor: '#ef4444' }}
                                className="relative group/segment"
                                title={`Collectible (Avoidable): ${collectible.percent}%`}
                            />
                            <div
                                style={{ width: `${discretionary.percent}%`, backgroundColor: '#94a3b8' }}
                                className="relative group/segment"
                                title={`Discretionary (Unavoidable): ${discretionary.percent}%`}
                            />
                        </div>
                    </div>

                    {/* Breakdown */}
                    <div className="space-y-3 flex-1">
                        {/* Collectible */}
                        <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-100">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <span className="text-sm font-medium text-slate-700">Collectible (Avoidable)</span>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-slate-900 tabular-nums">
                                    ${(collectible.value / 1000).toFixed(0)}K
                                </div>
                                <div className="text-xs text-slate-500">{collectible.percent}%</div>
                            </div>
                        </div>

                        {/* Discretionary */}
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-slate-400" />
                                <span className="text-sm font-medium text-slate-700">Discretionary (Unavoidable)</span>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-slate-900 tabular-nums">
                                    ${(discretionary.value / 1000).toFixed(0)}K
                                </div>
                                <div className="text-xs text-slate-500">{discretionary.percent}%</div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Note */}
                    <div className="mt-4 pt-3 border-t border-slate-100">
                        <p className="text-xs text-slate-400 text-center">
                            Focus on reducing collectible write-offs
                        </p>
                    </div>
                </div>

                {/* Write-Offs by Category Card */}
                <div className="metric-card p-6 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-center gap-2 mb-4">
                        <div className="p-2 rounded-lg bg-red-50">
                            <DollarSign size={18} className="text-red-600" />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-600">Write-Offs by Category</h3>
                    </div>

                    {/* Value */}
                    <div className="mb-4">
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-bold text-slate-900 tabular-nums">
                                {sortedCategories.length}
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Categories tracked</p>
                    </div>

                    {/* Category List */}
                    <div className="space-y-2 flex-1">
                        {sortedCategories.map((category, idx) => {
                            const maxValue = Math.max(...sortedCategories.map(c => c.value));
                            const barWidth = (category.value / maxValue) * 100;

                            return (
                                <div key={idx} className="space-y-1.5">
                                    {/* Label and Value */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-medium text-slate-600">{category.category}</span>
                                            {category.avoidable && (
                                                <span className="px-1.5 py-0.5 text-[10px] font-medium bg-red-100 text-red-700 rounded">
                                                    Avoidable
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-right">
                                            <span className="text-xs font-bold text-slate-900 tabular-nums">
                                                ${(category.value / 1000).toFixed(0)}K
                                            </span>
                                            <span className="text-xs text-slate-500 ml-2">{category.percent.toFixed(1)}%</span>
                                        </div>
                                    </div>

                                    {/* Bar */}
                                    <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="absolute left-0 top-0 h-full rounded-full transition-all duration-500"
                                            style={{
                                                width: `${barWidth}%`,
                                                backgroundColor: category.avoidable ? '#ef4444' : '#94a3b8',
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Footer Note */}
                    <div className="mt-4 pt-3 border-t border-slate-100">
                        <p className="text-xs text-slate-400 text-center">
                            Red = Avoidable • Gray = Unavoidable
                        </p>
                    </div>
                </div>
            </div>

            {/* Summary Footer */}
            <div className="text-xs text-slate-400 text-center pt-2">
                Primary drivers of Write-Off Rate • Diagnostic breakdowns available when off-target
            </div>
        </div>
    );
};
