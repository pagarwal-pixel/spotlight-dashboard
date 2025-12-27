// Dummy data for Spotlight Dashboard
// Based on metrics.json hierarchy

export const dummyData = {
    // Period selector
    selectedPeriod: "December 2024",

    // TRUE NORTH METRICS (Always visible)
    trueNorthMetrics: {
        revenueOverview: {
            totalBilled: 2500000,
            collected: 1875000,       // 75% of total
            adjustments: 375000,      // 15% of total
            outstanding: 250000,      // 10% of total
            trend: [72, 73, 74, 73, 75, 74, 75, 76, 75],
            target: 78,
            status: 'on-track' as const,
        },
        arDays: {
            value: 38.7,
            target: 35,
            trend: [42, 40, 38, 34, 32, 33, 36, 39, 38.7],
            delta: -1.2,
            status: 'off-target' as const,
        },
        writeOffRate: {
            value: 7.4,
            target: 6.0,
            trend: [8.2, 7.8, 7.2, 5.8, 5.2, 5.5, 6.5, 7.2, 7.4],
            delta: -0.8,
            status: 'off-target' as const,
        },
        arOver90Days: {
            value: 18.5,
            target: 15,
            trend: [22, 21, 20, 19, 18, 19, 18, 18.5],
            status: 'warning' as const,
        },
        cashCollectionVelocity: {
            value: 28,
            target: 25,
            trend: [32, 31, 30, 29, 28, 29, 28, 28],
            status: 'on-track' as const,
        },
    },

    // GROSS CHARGES DRILL-DOWN
    grossCharges: {
        totalBilled: 2500000,
        breakdown: [
            { name: 'Collected / Paid', value: 1875000, percent: 75, color: '#10b981' },
            { name: 'Adjustments', value: 375000, percent: 15, color: '#f59e0b' },
            { name: 'Outstanding AR', value: 250000, percent: 10, color: '#6b7280' },
        ],
        averageDailyRevenue: 80645,
    },

    // COLLECTED / PAID DRILL-DOWN
    collectedPaid: {
        total: 1875000,
        breakdown: [
            { name: 'Insurance Payments', value: 1500000, percent: 80, color: '#059669' },
            { name: 'Insured Patient', value: 281250, percent: 15, color: '#34d399' },
            { name: 'Pure Self-Pay', value: 93750, percent: 5, color: '#6ee7b7' },
        ],
    },

    // OUTSTANDING AR DRILL-DOWN
    outstandingAR: {
        total: 250000,
        breakdown: [
            { name: 'Insurance AR', value: 175000, percent: 70, color: '#475569' },
            { name: 'Insured Patient', value: 50000, percent: 20, color: '#64748b' },
            { name: 'Pure Self-Pay', value: 25000, percent: 10, color: '#94a3b8' },
        ],
    },

    // ADJUSTMENTS DRILL-DOWN
    adjustments: {
        total: 375000,
        breakdown: [
            { name: 'Contractual Insurance', value: 262500, percent: 70, color: '#d97706' },
            { name: 'Patient Adjustments', value: 75000, percent: 20, color: '#f59e0b' },
            { name: 'Write-Offs', value: 37500, percent: 10, color: '#fbbf24' },
        ],
    },

    // GROSS CHARGES DRILL-DOWN STRUCTURE
    grossChargesDrillDown: {
        collected: {
            title: 'Collected / Paid Revenue',
            total: 1875000,
            color: '#10b981',
            items: [
                { name: 'Insurance Payments', value: 1500000, percent: 80, color: '#059669' },
                { name: 'Insured Patient Payments', value: 281250, percent: 15, color: '#34d399' },
                { name: 'Pure Self-Pay Payments', value: 93750, percent: 5, color: '#6ee7b7' },
            ],
        },
        adjustments: {
            title: 'Adjustments',
            total: 375000,
            color: '#f59e0b',
            items: [
                { name: 'Contractual Insurance', value: 262500, percent: 70, color: '#d97706' },
                { name: 'Patient Adjustments', value: 75000, percent: 20, color: '#f59e0b' },
                { name: 'Write-Offs', value: 37500, percent: 10, color: '#fbbf24' },
            ],
        },
        outstanding: {
            title: 'Outstanding AR',
            total: 250000,
            color: '#6b7280',
            items: [
                { name: 'Outstanding Insurance AR', value: 175000, percent: 70, color: '#475569' },
                { name: 'Outstanding Insured Patient', value: 50000, percent: 20, color: '#64748b' },
                { name: 'Outstanding Pure Self-Pay', value: 25000, percent: 10, color: '#94a3b8' },
            ],
        },
    },

    // AR DAYS DRIVERS
    arDaysDrivers: {
        agingBuckets: [
            { bucket: '0-30 days', value: 100000, percent: 40 },
            { bucket: '31-60 days', value: 62500, percent: 25 },
            { bucket: '61-90 days', value: 41250, percent: 16.5 },
            { bucket: '91-120 days', value: 25000, percent: 10 },
            { bucket: '>120 days', value: 21250, percent: 8.5 },
        ],
        reworkLoopCount: 2.3,
        cleanClaimRate: 88.5,
        topPayers: [
            { payer: 'Blue Cross', arDays: 42, volume: 45000 },
            { payer: 'Aetna', arDays: 35, volume: 38000 },
            { payer: 'Medicare', arDays: 28, volume: 52000 },
            { payer: 'United Healthcare', arDays: 38, volume: 41000 },
            { payer: 'Cigna', arDays: 31, volume: 28000 },
        ],
    },

    // WRITE-OFF RATE DRIVERS
    writeOffDrivers: {
        byCategory: [
            { category: 'Timely Filing', value: 45000, percent: 24.3, avoidable: true },
            { category: 'No Authorization', value: 38000, percent: 20.5, avoidable: true },
            { category: 'Non-Covered Service', value: 35000, percent: 18.9, avoidable: false },
            { category: 'Duplicate Claim', value: 28000, percent: 15.1, avoidable: true },
            { category: 'Bad Debt', value: 25000, percent: 13.5, avoidable: false },
            { category: 'Other', value: 14000, percent: 7.6, avoidable: false },
        ],
        collectibleVsDiscretionary: {
            collectible: { value: 111000, percent: 60 },
            discretionary: { value: 74000, percent: 40 },
        },
        byPayer: [
            { payer: 'Blue Cross', value: 52000, percent: 28.1 },
            { payer: 'Aetna', value: 41000, percent: 22.2 },
            { payer: 'Medicare', value: 28000, percent: 15.1 },
            { payer: 'United Healthcare', value: 35000, percent: 18.9 },
            { payer: 'Other', value: 29000, percent: 15.7 },
        ],
    },
};

export type DummyData = typeof dummyData;
