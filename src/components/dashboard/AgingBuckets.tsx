"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface AgingBucket {
    bucket: string;
    value: number;
    percent: number;
}

interface AgingBucketsProps {
    buckets: AgingBucket[];
    title?: string;
    warningThreshold?: number; // Highlight buckets beyond this percentage
    className?: string;
}

export const AgingBuckets: React.FC<AgingBucketsProps> = ({
    buckets,
    title = "AR Aging Distribution",
    warningThreshold = 90,
    className,
}) => {
    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0,
            notation: 'compact',
        }).format(val);

    // Determine color based on bucket age
    const getColor = (bucketName: string): string => {
        if (bucketName.includes('0-30')) return '#10b981'; // Green
        if (bucketName.includes('31-60')) return '#22c55e'; // Light Green
        if (bucketName.includes('61-90')) return '#f59e0b'; // Amber
        if (bucketName.includes('91-120')) return '#ef4444'; // Red
        return '#dc2626'; // Dark Red for >120
    };

    const maxPercent = Math.max(...buckets.map(b => b.percent));

    return (
        <div className={cn("metric-card p-5", className)}>
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-4">{title}</h3>

            {/* Horizontal bar chart - Small Multiples style */}
            <div className="space-y-3">
                {buckets.map((bucket) => {
                    const isWarning = bucket.bucket.includes('91') || bucket.bucket.includes('>');
                    const color = getColor(bucket.bucket);

                    return (
                        <div key={bucket.bucket} className="flex items-center gap-3">
                            {/* Label */}
                            <span className={cn(
                                "text-xs font-medium w-20 flex-shrink-0",
                                isWarning ? "text-red-600" : "text-slate-600"
                            )}>
                                {bucket.bucket}
                            </span>

                            {/* Bar */}
                            <div className="flex-1 h-6 bg-slate-50 rounded relative">
                                <div
                                    className="h-full rounded transition-all duration-500"
                                    style={{
                                        width: `${(bucket.percent / maxPercent) * 100}%`,
                                        backgroundColor: color,
                                        opacity: 0.8
                                    }}
                                />
                                {/* Value inside bar */}
                                <span className={cn(
                                    "absolute right-2 top-1/2 -translate-y-1/2 text-xs font-semibold tabular-nums",
                                    bucket.percent > 30 ? "text-white" : "text-slate-700"
                                )}>
                                    {formatCurrency(bucket.value)}
                                </span>
                            </div>

                            {/* Percentage */}
                            <span className={cn(
                                "text-xs font-semibold w-12 text-right tabular-nums",
                                isWarning ? "text-red-600" : "text-slate-500"
                            )}>
                                {bucket.percent.toFixed(1)}%
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Risk summary */}
            <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">AR &gt; 90 Days:</span>
                    <span className="font-semibold text-red-600">
                        {buckets
                            .filter(b => b.bucket.includes('91') || b.bucket.includes('>'))
                            .reduce((sum, b) => sum + b.percent, 0)
                            .toFixed(1)}%
                    </span>
                </div>
            </div>
        </div>
    );
};
