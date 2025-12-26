import { DummyData } from './dummy-data';

/**
 * Hierarchical Metric Structure
 * Based on metrics.json:
 * - Level 1: True North Metrics (always visible)
 * - Level 2: Primary Drivers (shown on drill-down)
 * - Level 3: Conditional Diagnostics (shown when off-target)
 */

export interface DrillDownData {
    title: string;
    description: string;
    value: string | number;
    unit?: string;
    status: 'on-track' | 'warning' | 'off-target';
    sections: {
        title: string;
        subtitle?: string;
        metrics: {
            name: string;
            value: number;
            percent: number;
            color?: string;
            avoidable?: boolean;
        }[];
        type: 'composition' | 'driver' | 'diagnostic';
    }[];
}

/**
 * Get drill-down data for Gross Charges (Revenue Overview)
 * TRUE NORTH → PRIMARY DRIVERS
 */
export function getGrossChargesDrillDown(data: DummyData): DrillDownData {
    return {
        title: 'Gross Charges Overview',
        description: 'Allocation of total billed revenue - where every billed dollar goes',
        value: `$${(data.grossCharges.totalBilled / 1000).toFixed(0)}K`,
        unit: '',
        status: data.trueNorthMetrics.revenueOverview.status,
        sections: [
            {
                title: 'Payment Composition',
                subtitle: 'Breakdown of collected/paid revenue',
                type: 'composition',
                metrics: data.collectedPaid.breakdown.map((item, idx) => ({
                    name: item.name,
                    value: item.value,
                    percent: item.percent,
                    color: ['#10b981', '#6366f1', '#8b5cf6'][idx],
                })),
            },
            {
                title: 'Adjustment Composition',
                subtitle: 'Breakdown of total adjustments',
                type: 'composition',
                metrics: data.adjustments.breakdown.map((item, idx) => ({
                    name: item.name,
                    value: item.value,
                    percent: item.percent,
                    color: ['#f59e0b', '#fb923c', '#ef4444'][idx],
                })),
            },
            {
                title: 'Outstanding AR Composition',
                subtitle: 'Breakdown of receivables still pending',
                type: 'composition',
                metrics: data.outstandingAR.breakdown.map((item, idx) => ({
                    name: item.name,
                    value: item.value,
                    percent: item.percent,
                    color: ['#64748b', '#94a3b8', '#cbd5e1'][idx],
                })),
            },
        ],
    };
}

/**
 * Get drill-down data for AR Days
 * TRUE NORTH → PRIMARY DRIVERS → CONDITIONAL DIAGNOSTICS
 */
export function getARDaysDrillDown(data: DummyData): DrillDownData {
    const isOffTarget = data.trueNorthMetrics.arDays.status === 'off-target';

    const sections: DrillDownData['sections'] = [
        {
            title: 'AR Aging Buckets',
            subtitle: 'Distribution of outstanding AR by age bucket',
            type: 'driver',
            metrics: data.arDaysDrivers.agingBuckets.map((bucket, idx) => ({
                name: bucket.bucket,
                value: bucket.value,
                percent: bucket.percent,
                color: idx < 2 ? '#10b981' : idx < 3 ? '#f59e0b' : '#ef4444',
            })),
        },
    ];

    // Show diagnostics if off-target
    if (isOffTarget) {
        sections.push({
            title: 'AR Days by Payer',
            subtitle: 'Payment velocity by payer - diagnostic view',
            type: 'diagnostic',
            metrics: data.arDaysDrivers.topPayers.map((payer, idx) => ({
                name: payer.payer,
                value: payer.volume,
                percent: (payer.arDays / data.trueNorthMetrics.arDays.value) * 100,
                color: payer.arDays > 40 ? '#ef4444' : payer.arDays > 35 ? '#f59e0b' : '#10b981',
            })),
        });
    }

    return {
        title: 'AR Days',
        description: 'Days to collect total outstanding AR - average time revenue remains uncollected',
        value: data.trueNorthMetrics.arDays.value.toFixed(1),
        unit: 'days',
        status: data.trueNorthMetrics.arDays.status,
        sections,
    };
}

/**
 * Get drill-down data for Write-Off Rate
 * TRUE NORTH → PRIMARY DRIVERS → CONDITIONAL DIAGNOSTICS
 */
export function getWriteOffDrillDown(data: DummyData): DrillDownData {
    const isOffTarget = data.trueNorthMetrics.writeOffRate.status === 'off-target';

    const sections: DrillDownData['sections'] = [
        {
            title: 'Write-Offs by Category',
            subtitle: 'Breakdown of write-offs by category - each maps to a corrective lever',
            type: 'driver',
            metrics: data.writeOffDrivers.byCategory.map((cat, idx) => ({
                name: cat.category,
                value: cat.value,
                percent: cat.percent,
                color: cat.avoidable ? '#ef4444' : '#94a3b8',
                avoidable: cat.avoidable,
            })),
        },
        {
            title: 'Collectible vs Discretionary',
            subtitle: 'Separation of avoidable vs unavoidable write-offs',
            type: 'driver',
            metrics: [
                {
                    name: 'Collectible (Avoidable)',
                    value: data.writeOffDrivers.collectibleVsDiscretionary.collectible.value,
                    percent: data.writeOffDrivers.collectibleVsDiscretionary.collectible.percent,
                    color: '#ef4444',
                    avoidable: true,
                },
                {
                    name: 'Discretionary (Unavoidable)',
                    value: data.writeOffDrivers.collectibleVsDiscretionary.discretionary.value,
                    percent: data.writeOffDrivers.collectibleVsDiscretionary.discretionary.percent,
                    color: '#94a3b8',
                    avoidable: false,
                },
            ],
        },
    ];

    // Show diagnostics if off-target
    if (isOffTarget) {
        sections.push({
            title: 'Write-Offs by Payer',
            subtitle: 'Write-offs segmented by payer - flags payer-rule or contract issues',
            type: 'diagnostic',
            metrics: data.writeOffDrivers.byPayer.map((payer) => ({
                name: payer.payer,
                value: payer.value,
                percent: payer.percent,
                color: payer.percent > 25 ? '#ef4444' : payer.percent > 20 ? '#f59e0b' : '#10b981',
            })),
        });
    }

    return {
        title: 'Write-Off Rate',
        description: 'Percentage of gross charges written off - are we losing revenue?',
        value: data.trueNorthMetrics.writeOffRate.value.toFixed(1),
        unit: '%',
        status: data.trueNorthMetrics.writeOffRate.status,
        sections,
    };
}

/**
 * Get drill-down data based on metric type
 */
export function getMetricDrillDown(
    metricType: 'grossCharges' | 'arDays' | 'writeOff',
    data: DummyData
): DrillDownData {
    switch (metricType) {
        case 'grossCharges':
            return getGrossChargesDrillDown(data);
        case 'arDays':
            return getARDaysDrillDown(data);
        case 'writeOff':
            return getWriteOffDrillDown(data);
    }
}
