"use client";

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { ToggleLeft, ToggleRight } from 'lucide-react';

interface RevenueDispositionProps {
    collected: number;
    writtenOff: number;
    outstanding: number;
}

export const RevenueDisposition: React.FC<RevenueDispositionProps> = ({
    collected,
    writtenOff,
    outstanding,
}) => {
    const [showPercentage, setShowPercentage] = useState(false);

    const total = collected + writtenOff + outstanding;

    const getPercent = (val: number) => ((val / total) * 100).toFixed(1) + '%';
    const getCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    const formatValue = (val: number) => showPercentage ? getPercent(val) : getCurrency(val);

    return (
        <div className="w-full bg-card p-6 rounded-xl border shadow-sm mb-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold tracking-tight">Revenue Disposition Overview</h2>
                    <p className="text-sm text-muted-foreground">Disposition of Total Billed ($ & %)</p>
                </div>

                <div className="flex items-center gap-2">
                    <span className={cn("text-xs font-medium cursor-pointer", !showPercentage ? "text-primary" : "text-muted-foreground")} onClick={() => setShowPercentage(false)}>$ Value</span>
                    <button onClick={() => setShowPercentage(!showPercentage)} className="text-primary focus:outline-none">
                        {showPercentage ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                    </button>
                    <span className={cn("text-xs font-medium cursor-pointer", showPercentage ? "text-primary" : "text-muted-foreground")} onClick={() => setShowPercentage(true)}>Percentage</span>
                </div>
            </div>

            {/* The Bar */}
            <div className="w-full h-12 flex rounded-md overflow-hidden bg-secondary/50">
                <div
                    style={{ width: `${(collected / total) * 100}%` }}
                    className="h-full bg-emerald-500/90 flex items-center justify-center text-white text-xs font-bold transition-all duration-500 hover:bg-emerald-500"
                    title={`Collected: ${getCurrency(collected)}`}
                />
                <div
                    style={{ width: `${(writtenOff / total) * 100}%` }}
                    className="h-full bg-red-400/90 flex items-center justify-center text-white text-xs font-bold transition-all duration-500 hover:bg-red-400"
                    title={`Written Off: ${getCurrency(writtenOff)}`}
                />
                <div
                    style={{ width: `${(outstanding / total) * 100}%` }}
                    className="h-full bg-slate-400/90 flex items-center justify-center text-white text-xs font-bold transition-all duration-500 hover:bg-slate-400"
                    title={`Outstanding: ${getCurrency(outstanding)}`}
                />
            </div>

            {/* Legends / Data Table below */}
            <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="text-left border-l-2 border-emerald-500 pl-3">
                    <span className="text-xs text-muted-foreground block mb-1">Collected / Paid</span>
                    <span className="text-xl font-bold block">{formatValue(collected)}</span>
                    <span className="text-xs text-muted-foreground">
                        {showPercentage ? getCurrency(collected) : getPercent(collected)} of total
                    </span>
                </div>
                <div className="text-left border-l-2 border-red-400 pl-3">
                    <span className="text-xs text-muted-foreground block mb-1">Written Off</span>
                    <span className="text-xl font-bold block">{formatValue(writtenOff)}</span>
                    <span className="text-xs text-muted-foreground">
                        {showPercentage ? getCurrency(writtenOff) : getPercent(writtenOff)} of total
                    </span>
                </div>
                <div className="text-left border-l-2 border-slate-400 pl-3">
                    <span className="text-xs text-muted-foreground block mb-1">Outstanding (AR)</span>
                    <span className="text-xl font-bold block">{formatValue(outstanding)}</span>
                    <span className="text-xs text-muted-foreground">
                        {showPercentage ? getCurrency(outstanding) : getPercent(outstanding)} of total
                    </span>
                </div>
            </div>

            <p className="text-xs text-muted-foreground/50 mt-4 pt-4 border-t w-full text-center">
                All charges for the selected period are represented by collected, written off, or outstanding AR.
            </p>
        </div>
    );
};
