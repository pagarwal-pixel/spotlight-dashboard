"use client";

import React from 'react';
import { TrendingUp } from 'lucide-react';

interface DrillDownItem {
    name: string;
    value: number;
    percent: number;
    color?: string;
}

interface DrillDownSegment {
    title: string;
    total: number;
    items: DrillDownItem[];
    color: string;
}

interface GrossChargesDrillDownProps {
    totalBilled: number;
    segments: {
        collected: DrillDownSegment;
        adjustments: DrillDownSegment;
        outstanding: DrillDownSegment;
    };
}

const BreakdownCard: React.FC<{ segment: DrillDownSegment }> = ({ segment }) => {
    return (
        <div className="metric-card p-6 h-full flex flex-col">
            {/* Header */}
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-slate-600 mb-2">{segment.title}</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-slate-900 tabular-nums">
                        ${(segment.total / 1000).toFixed(0)}K
                    </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Total {segment.title.toLowerCase()}</p>
            </div>

            {/* Bar Charts */}
            <div className="flex-1 flex flex-col justify-center space-y-4">
                {segment.items.map((item, idx) => {
                    const maxValue = Math.max(...segment.items.map(i => i.value));
                    const barHeight = (item.value / maxValue) * 100;

                    return (
                        <div key={idx} className="space-y-2">
                            {/* Label and Value */}
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-600">{item.name}</span>
                                <div className="text-right">
                                    <span className="text-sm font-bold text-slate-900 tabular-nums">
                                        ${(item.value / 1000).toFixed(0)}K
                                    </span>
                                    <span className="text-xs text-slate-500 ml-2">{item.percent}%</span>
                                </div>
                            </div>

                            {/* Bar */}
                            <div className="relative h-12 bg-slate-100 rounded overflow-hidden">
                                <div
                                    className="absolute left-0 top-0 h-full rounded transition-all duration-500 flex items-center justify-center"
                                    style={{
                                        width: `${barHeight}%`,
                                        backgroundColor: item.color || segment.color,
                                    }}
                                >
                                    {barHeight > 20 && (
                                        <span className="text-xs font-semibold text-white">
                                            {item.percent}%
                                        </span>
                                    )}
                                </div>
                                {barHeight <= 20 && (
                                    <span
                                        className="absolute text-xs font-semibold text-slate-600"
                                        style={{ left: `${barHeight + 2}%`, top: '50%', transform: 'translateY(-50%)' }}
                                    >
                                        {item.percent}%
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Footer Note */}
            <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-400 text-center">
                    {segment.items.length} components
                </p>
            </div>
        </div>
    );
};

export const GrossChargesDrillDown: React.FC<GrossChargesDrillDownProps> = ({
    totalBilled,
    segments,
}) => {
    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={16} className="text-indigo-600" />
                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                    Gross Charges Breakdown
                </h2>
            </div>

            {/* Three Cards Side-by-Side */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BreakdownCard segment={segments.collected} />
                <BreakdownCard segment={segments.adjustments} />
                <BreakdownCard segment={segments.outstanding} />
            </div>

            {/* Summary Footer */}
            <div className="text-xs text-slate-400 text-center pt-2">
                All gross charges resolve into these three categories • Must sum to 100%
            </div>
        </div>
    );
};
