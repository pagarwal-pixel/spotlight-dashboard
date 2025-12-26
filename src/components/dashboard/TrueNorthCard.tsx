"use client";

import React from 'react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Minus, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SparklineProps {
    data: number[];
    color?: string;
    height?: number;
}

export const Sparkline: React.FC<SparklineProps> = ({
    data,
    color = '#6366f1',
    height = 40
}) => {
    const chartData = data.map((value, index) => ({ value, index }));

    return (
        <div className="w-full" style={{ height }}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                    <defs>
                        <linearGradient id={`gradient-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={color} stopOpacity={0.2} />
                            <stop offset="100%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={color}
                        strokeWidth={1.5}
                        fill={`url(#gradient-${color.replace('#', '')})`}
                        dot={false}
                        isAnimationActive={false}
                    />
                </AreaChart>
            </ResponsiveContainer>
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
}) => {
    const statusColors = {
        'on-track': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', accent: '#10b981' },
        'warning': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', accent: '#f59e0b' },
        'off-target': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', accent: '#ef4444' },
    };

    const statusConfig = statusColors[status];

    const DeltaIcon = delta === undefined ? Minus :
        delta > 0 ? TrendingUp :
            delta < 0 ? TrendingDown : Minus;

    // For AR Days and Write-Off Rate, lower is better
    const lowerIsBetter = title.includes('Days') || title.includes('Rate') || title.includes('%');
    const isPositiveTrend = lowerIsBetter ? (delta ?? 0) < 0 : (delta ?? 0) > 0;

    return (
        <div
            className={cn(
                "metric-card p-6 cursor-pointer group relative",
                className
            )}
            onClick={onClick}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide">{title}</h3>
                    {description && (
                        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
                    )}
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

            {/* Big Number - Tufte Style */}
            <div className="flex items-baseline gap-2 mb-2">
                <span className="metric-value">{value}</span>
                {unit && <span className="text-xl font-medium text-slate-400">{unit}</span>}
            </div>

            {/* Delta indicator */}
            {delta !== undefined && (
                <div className={cn(
                    "flex items-center gap-1 text-sm font-medium mb-4",
                    isPositiveTrend ? "text-emerald-600" : "text-red-600"
                )}>
                    <DeltaIcon size={14} strokeWidth={2.5} />
                    <span>{Math.abs(delta).toFixed(1)}{deltaLabel || ''}</span>
                    <span className="text-slate-400 font-normal ml-1">vs prior period</span>
                </div>
            )}

            {/* Sparkline - No axes, pure Tufte */}
            <div className="mt-4 mb-4">
                <Sparkline data={trend} color={statusConfig.accent} height={48} />
            </div>

            {/* Target benchmark line */}
            <div className="flex items-center justify-between pt-3 border-t border-dashed border-slate-200">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                    <span className="text-xs text-slate-500">
                        Target: <span className="font-semibold text-slate-700">{target}{unit}</span>
                    </span>
                </div>
                <div className="drilldown-hint flex items-center gap-1 text-xs text-primary font-medium">
                    <span>View Details</span>
                    <ChevronRight size={14} />
                </div>
            </div>
        </div>
    );
};
