"use client";

import React from 'react';
import { Clock, TrendingUp, AlertCircle, RefreshCw } from 'lucide-react';

interface ARAgingBucket {
    bucket: string;
    value: number;
    percent: number;
}

interface ARDaysDrillDownProps {
    arOver90Days: {
        value: number;
        target: number;
        trend: number[];
        status: 'on-track' | 'warning' | 'off-target';
    };
    agingBuckets: ARAgingBucket[];
    cashCollectionVelocity: {
        value: number;
        target: number;
        status: 'on-track' | 'warning' | 'off-target';
    };
    reworkLoopCount: number;
    cleanClaimRate: number;
}

const MetricCard: React.FC<{
    title: string;
    value: string | number;
    unit?: string;
    subtitle?: string;
    status?: 'on-track' | 'warning' | 'off-target';
    icon: React.ReactNode;
    trend?: number[];
    children?: React.ReactNode;
}> = ({ title, value, unit, subtitle, status, icon, trend, children }) => {
    const statusColors = {
        'on-track': 'text-emerald-600',
        'warning': 'text-amber-600',
        'off-target': 'text-red-600',
    };

    return (
        <div className="metric-card p-6 h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${status ? `bg-${status === 'on-track' ? 'emerald' : status === 'warning' ? 'amber' : 'red'}-50` : 'bg-slate-50'}`}>
                        {icon}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-600">{title}</h3>
                </div>
            </div>

            {/* Value */}
            <div className="mb-2">
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-900 tabular-nums">
                        {value}
                    </span>
                    {unit && <span className="text-xl font-semibold text-slate-500">{unit}</span>}
                </div>
                {subtitle && (
                    <p className={`text-xs font-medium mt-1 ${status ? statusColors[status] : 'text-slate-500'}`}>
                        {subtitle}
                    </p>
                )}
            </div>

            {/* Trend Sparkline */}
            {trend && trend.length > 0 && (
                <div className="mt-2 mb-3">
                    <svg width="100%" height="32" className="opacity-60">
                        <polyline
                            points={trend.map((val, idx) => {
                                const x = (idx / (trend.length - 1)) * 100;
                                const max = Math.max(...trend);
                                const min = Math.min(...trend);
                                const y = 28 - ((val - min) / (max - min)) * 24;
                                return `${x}%,${y}`;
                            }).join(' ')}
                            fill="none"
                            stroke={status === 'on-track' ? '#10b981' : status === 'warning' ? '#f59e0b' : '#ef4444'}
                            strokeWidth="2"
                        />
                    </svg>
                </div>
            )}

            {/* Custom Content */}
            {children && <div className="flex-1">{children}</div>}
        </div>
    );
};

export const ARDaysDrillDown: React.FC<ARDaysDrillDownProps> = ({
    arOver90Days,
    agingBuckets,
    cashCollectionVelocity,
    reworkLoopCount,
    cleanClaimRate,
}) => {
    const getStatusSubtitle = (value: number, target: number, unit: string) => {
        const diff = value - target;
        if (Math.abs(diff) < 0.1) return `On target (${target}${unit})`;
        if (diff > 0) return `${Math.abs(diff).toFixed(1)}${unit} above target`;
        return `${Math.abs(diff).toFixed(1)}${unit} below target`;
    };

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-amber-600" />
                <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                    AR Days Primary Drivers
                </h2>
            </div>

            {/* Four Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* % AR > 90 Days */}
                <MetricCard
                    title="% AR > 90 Days"
                    value={arOver90Days.value}
                    unit="%"
                    subtitle={getStatusSubtitle(arOver90Days.value, arOver90Days.target, '%')}
                    status={arOver90Days.status}
                    icon={<AlertCircle size={18} className={arOver90Days.status === 'on-track' ? 'text-emerald-600' : arOver90Days.status === 'warning' ? 'text-amber-600' : 'text-red-600'} />}
                    trend={arOver90Days.trend}
                />

                {/* AR Aging Buckets */}
                <MetricCard
                    title="AR Aging Buckets"
                    value={agingBuckets.length}
                    unit=" buckets"
                    subtitle="Distribution by age"
                    icon={<TrendingUp size={18} className="text-slate-600" />}
                >
                    <div className="space-y-2">
                        {agingBuckets.slice(0, 3).map((bucket, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs">
                                <span className="text-slate-600">{bucket.bucket}</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-indigo-500 rounded-full"
                                            style={{ width: `${bucket.percent}%` }}
                                        />
                                    </div>
                                    <span className="text-slate-900 font-semibold tabular-nums w-10 text-right">
                                        {bucket.percent}%
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </MetricCard>

                {/* Cash Collection Velocity */}
                <MetricCard
                    title="Cash Collection Velocity"
                    value={cashCollectionVelocity.value}
                    unit=" days"
                    subtitle={getStatusSubtitle(cashCollectionVelocity.value, cashCollectionVelocity.target, ' days')}
                    status={cashCollectionVelocity.status}
                    icon={<Clock size={18} className={cashCollectionVelocity.status === 'on-track' ? 'text-emerald-600' : 'text-amber-600'} />}
                />

                {/* Rework Loop Count */}
                <MetricCard
                    title="Rework Loop Count"
                    value={reworkLoopCount}
                    unit=" touches"
                    subtitle={`${cleanClaimRate}% clean claim rate`}
                    status={cleanClaimRate >= 95 ? 'on-track' : cleanClaimRate >= 90 ? 'warning' : 'off-target'}
                    icon={<RefreshCw size={18} className="text-slate-600" />}
                />
            </div>

            {/* Summary Footer */}
            <div className="text-xs text-slate-400 text-center pt-2">
                Primary drivers of AR Days performance • Diagnostic metrics available when off-target
            </div>
        </div>
    );
};
