"use client";

import React from 'react';
import { ResponsiveContainer, AreaChart, Area, ReferenceLine } from 'recharts';
import { cn } from '@/lib/utils';

interface SparklineProps {
    data: number[];
    color?: string;
    height?: number;
    target?: number;
    currentValue?: number;
    unit?: string;
}

export const Sparkline: React.FC<SparklineProps> = ({
    data,
    color = '#6366f1',
    height = 120,
    target,
    currentValue,
    unit = ''
}) => {
    const chartData = data.map((value, index) => ({ value, index }));

    // Generate unique ID to avoid gradient collisions
    const uniqueId = React.useId();
    const gradientId = `gradient-${uniqueId}`;

    return (
        <div className="w-full relative" style={{ height }}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 50, bottom: 10, left: 10 }}>
                    <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={color} stopOpacity={0.08} />
                            <stop offset="100%" stopColor={color} stopOpacity={0.02} />
                        </linearGradient>
                    </defs>

                    {/* Target reference line - dashed */}
                    {target !== undefined && (
                        <ReferenceLine
                            y={target}
                            stroke="#cbd5e1"
                            strokeDasharray="3 3"
                            strokeWidth={1}
                        />
                    )}

                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={color}
                        strokeWidth={2}
                        fill={`url(#${gradientId})`}
                        dot={false}
                        isAnimationActive={false}
                    />
                </AreaChart>
            </ResponsiveContainer>

            {/* Value labels on the right */}
            {currentValue !== undefined && (
                <div className="absolute right-0 top-1/4 text-xs font-medium text-slate-600 tabular-nums">
                    {currentValue}{unit}
                </div>
            )}
            {target !== undefined && (
                <div className="absolute right-0 bottom-1/4 text-xs text-slate-400 tabular-nums">
                    {target}
                </div>
            )}
        </div>
    );
};

interface TrueNorthCardProps {
    title: string;
    value: string | number;
    unit?: string;
    target: number;
    targetLabel?: string;
    trend: number[];
    delta?: number;
    deltaLabel?: string;
    status: 'on-track' | 'warning' | 'off-target';
    description?: string;
    onClick?: () => void;
    className?: string;
    isActive?: boolean;
}

export const TrueNorthCard: React.FC<TrueNorthCardProps> = ({
    title,
    value,
    unit,
    target,
    targetLabel,
    trend,
    delta,
    deltaLabel,
    status,
    description,
    onClick,
    className,
    isActive = false,
}) => {
    const statusColors = {
        'on-track': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', accent: '#10b981' },
        'warning': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', accent: '#f59e0b' },
        'off-target': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', accent: '#ef4444' },
    };

    const statusConfig = statusColors[status];
    const numericValue = typeof value === 'number' ? value : parseFloat(value.toString());

    return (
        <div
            className={cn(
                "metric-card p-6 cursor-pointer group relative h-full flex flex-col transition-all duration-200",
                isActive && "ring-2 ring-indigo-500 shadow-lg shadow-indigo-100 bg-indigo-50/30",
                className
            )}
            onClick={onClick}
        >
            {/* Title */}
            <h3 className="text-base font-semibold text-slate-900 mb-2">{title}</h3>

            {/* Description */}
            {description && (
                <p className="text-xs text-slate-500 mb-4">{description}</p>
            )}

            {/* Big Number */}
            <div className="mb-3">
                <div className="flex items-baseline gap-1">
                    <span className="text-6xl font-bold tracking-tight tabular-nums text-slate-900">
                        {value}
                    </span>
                    {unit && <span className="text-2xl font-medium text-slate-900">{unit}</span>}
                </div>
            </div>

            {/* Sparkline - takes up most remaining space */}
            <div className="flex-grow mb-3">
                <Sparkline
                    data={trend}
                    color={statusConfig.accent}
                    height={120}
                    target={target}
                    currentValue={numericValue}
                    unit={unit}
                />
            </div>

            {/* Target line at bottom */}
            <div className="text-center pt-3 border-t border-slate-200">
                <span className="text-sm text-slate-600">
                    Target: <span className="font-semibold text-slate-900">≤ {target}{unit}</span>
                </span>
            </div>
        </div>
    );
};
