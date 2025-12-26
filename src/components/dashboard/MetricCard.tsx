"use client";

import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from 'recharts';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
    title: string;
    value: string | number;
    trendData: { value: number }[];
    target: string;
    context?: string;
    trendDirection?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    trendData,
    target,
    context,
    trendDirection,
    trendValue,
    className,
}) => {
    return (
        <div className={cn("p-6 bg-card rounded-xl border shadow-sm flex flex-col justify-between h-full", className)}>
            <div>
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">{title}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-4xl font-bold tracking-tight">{value}</span>
                    {trendDirection && (
                        <div className={cn("flex items-center text-xs font-medium px-2 py-0.5 rounded-full",
                            trendDirection === 'up' ? "text-green-600 bg-green-50" :
                                trendDirection === 'down' ? "text-red-600 bg-red-50" : "text-gray-600 bg-gray-50"
                        )}>
                            {trendDirection === 'up' ? <ArrowUp size={12} /> :
                                trendDirection === 'down' ? <ArrowDown size={12} /> : <Minus size={12} />}
                            <span className="ml-1">{trendValue}</span>
                        </div>
                    )}
                </div>
                {context && <p className="text-xs text-muted-foreground mb-4">{context}</p>}
            </div>

            <div className="mt-4">
                <div className="h-16 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData}>
                            <defs>
                                <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="currentColor" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="currentColor" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="currentColor"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill={`url(#gradient-${title})`}
                                className="text-primary"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-dashed">
                    <span className="text-xs font-semibold text-muted-foreground">Target: {target}</span>
                    <span className="text-xs text-muted-foreground">12-mo trend</span>
                </div>
            </div>
        </div>
    );
};
