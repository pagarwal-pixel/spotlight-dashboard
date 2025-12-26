"use client";

import React from 'react';
import { X, TrendingDown, Info } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { cn } from '@/lib/utils';

interface DrillDownMetric {
    name: string;
    value: number;
    percent: number;
    color?: string;
    avoidable?: boolean;
}

interface MetricDrillDownProps {
    isOpen: boolean;
    onClose: () => void;
    metricType: 'grossCharges' | 'arDays' | 'writeOff' | null;
    data: {
        title: string;
        description: string;
        value: string | number;
        unit?: string;
        status: 'on-track' | 'warning' | 'off-target';
        sections: {
            title: string;
            subtitle?: string;
            metrics: DrillDownMetric[];
            type: 'composition' | 'driver' | 'diagnostic';
        }[];
    } | null;
}

const STATUS_COLORS = {
    'on-track': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    'warning': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    'off-target': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
};

const DEFAULT_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

export const MetricDrillDown: React.FC<MetricDrillDownProps> = ({
    isOpen,
    onClose,
    metricType,
    data,
}) => {
    if (!isOpen || !data) return null;

    const statusConfig = STATUS_COLORS[data.status];

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
                onClick={onClose}
            />

            {/* Slide-out Panel */}
            <div className="fixed inset-y-0 right-0 w-full md:w-[800px] lg:w-[1000px] bg-white shadow-2xl z-50 overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-slate-200 z-10">
                    <div className="p-6">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h2 className="text-2xl font-bold text-slate-900">{data.title}</h2>
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-xs font-semibold border",
                                        statusConfig.bg,
                                        statusConfig.text,
                                        statusConfig.border
                                    )}>
                                        {data.status === 'on-track' ? 'On Track' : data.status === 'warning' ? 'Warning' : 'Off Target'}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-500">{data.description}</p>
                                <div className="flex items-baseline gap-2 mt-4">
                                    <span className="text-4xl font-bold text-slate-900 tabular-nums">
                                        {data.value}
                                    </span>
                                    {data.unit && <span className="text-xl font-medium text-slate-400">{data.unit}</span>}
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                            >
                                <X size={24} className="text-slate-400" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-8">
                    {data.sections.map((section, sectionIdx) => (
                        <section key={sectionIdx} className="space-y-4">
                            {/* Section Header */}
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                                    {section.title}
                                </h3>
                                {section.subtitle && (
                                    <p className="text-sm text-slate-500">{section.subtitle}</p>
                                )}
                            </div>

                            {/* Visualization */}
                            <div className="metric-card p-6">
                                {/* Bar Chart */}
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart
                                        data={section.metrics}
                                        layout="vertical"
                                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={true} vertical={false} />
                                        <XAxis
                                            type="number"
                                            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                                            stroke="#94a3b8"
                                            fontSize={12}
                                        />
                                        <YAxis
                                            type="category"
                                            dataKey="name"
                                            stroke="#94a3b8"
                                            fontSize={12}
                                            width={150}
                                        />
                                        <Tooltip
                                            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Amount']}
                                            contentStyle={{
                                                backgroundColor: 'white',
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '8px',
                                                fontSize: '12px'
                                            }}
                                        />
                                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                            {section.metrics.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={entry.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                                                />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>

                                {/* Metrics List */}
                                <div className="mt-6 space-y-3">
                                    {section.metrics.map((metric, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-3 h-3 rounded-full"
                                                    style={{ backgroundColor: metric.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length] }}
                                                />
                                                <span className="text-sm font-medium text-slate-700">
                                                    {metric.name}
                                                </span>
                                                {metric.avoidable !== undefined && (
                                                    <span className={cn(
                                                        "px-2 py-0.5 rounded text-xs font-medium",
                                                        metric.avoidable
                                                            ? "bg-red-50 text-red-700"
                                                            : "bg-slate-100 text-slate-600"
                                                    )}>
                                                        {metric.avoidable ? 'Avoidable' : 'Unavoidable'}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-baseline gap-3">
                                                <span className="text-lg font-semibold text-slate-900 tabular-nums">
                                                    ${(metric.value / 1000).toFixed(0)}K
                                                </span>
                                                <span className="text-sm text-slate-500 tabular-nums min-w-[3rem] text-right">
                                                    {metric.percent.toFixed(1)}%
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Conditional Info */}
                            {section.type === 'diagnostic' && (
                                <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                    <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                                    <div className="text-sm text-blue-900">
                                        <span className="font-semibold">Diagnostic View:</span> This breakdown is shown because the metric is off-target. Use this to identify root causes and corrective actions.
                                    </div>
                                </div>
                            )}
                        </section>
                    ))}
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 p-4">
                    <div className="flex items-center justify-between">
                        <p className="text-xs text-slate-500">
                            Data as of December 26, 2024
                        </p>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
