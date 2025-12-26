"use client";

import React, { useState } from 'react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { TrueNorthCard } from '@/components/dashboard/TrueNorthCard';
import { GrossChargesCard } from '@/components/dashboard/GrossChargesCard';
import { AgingBuckets } from '@/components/dashboard/AgingBuckets';
import { DrillDownList } from '@/components/dashboard/DrillDownList';
import { WriteOffBreakdown } from '@/components/dashboard/WriteOffBreakdown';
import { MetricDrillDown } from '@/components/dashboard/MetricDrillDown';
import { dummyData } from '@/lib/dummy-data';
import { getMetricDrillDown } from '@/lib/metric-hierarchy';
import { Info, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const [selectedMetric, setSelectedMetric] = useState<'grossCharges' | 'arDays' | 'writeOff' | null>(null);
  const [isDrillDownOpen, setIsDrillDownOpen] = useState(false);
  const data = dummyData;

  const handleMetricClick = (metricType: 'grossCharges' | 'arDays' | 'writeOff') => {
    setSelectedMetric(metricType);
    setIsDrillDownOpen(true);
  };

  const drillDownData = selectedMetric ? getMetricDrillDown(selectedMetric, data) : null;

  return (
    <div className="min-h-screen bg-slate-50/80">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-200">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">Spotlight</span>
              <span className="hidden md:inline text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-medium">
                BETA
              </span>
            </div>

            {/* Nav Links */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-indigo-600">Dashboard</a>
              <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">Reports</a>
              <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">Analytics</a>
              <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">Settings</a>
            </nav>

            {/* User Avatar */}
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Info size={18} className="text-slate-500" />
              </button>
              <div className="w-9 h-9 bg-gradient-to-br from-slate-600 to-slate-800 rounded-full flex items-center justify-center text-white text-sm font-medium shadow-sm">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">

        {/* Page Header */}
        <PageHeader
          title="Revenue Health"
          subtitle="Executive overview of your revenue cycle performance. Focus on True North metrics that drive financial outcomes."
        />

        {/* Section: True North Metrics */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
              True North Metrics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GrossChargesCard
              totalBilled={data.grossCharges.totalBilled}
              averageDailyRevenue={data.grossCharges.averageDailyRevenue}
              segments={data.grossCharges.breakdown}
              trend={data.trueNorthMetrics.revenueOverview.trend}
              target={data.trueNorthMetrics.revenueOverview.target}
              status={data.trueNorthMetrics.revenueOverview.status}
              onClick={() => handleMetricClick('grossCharges')}
            />

            <TrueNorthCard
              title="AR Days"
              value={data.trueNorthMetrics.arDays.value}
              unit=" days"
              target={data.trueNorthMetrics.arDays.target}
              trend={data.trueNorthMetrics.arDays.trend}
              delta={data.trueNorthMetrics.arDays.delta}
              deltaLabel=" days"
              status={data.trueNorthMetrics.arDays.status}
              description="Days to collect total AR"
              onClick={() => handleMetricClick('arDays')}
            />

            <TrueNorthCard
              title="Write-Off Rate"
              value={data.trueNorthMetrics.writeOffRate.value}
              unit="%"
              target={data.trueNorthMetrics.writeOffRate.target}
              trend={data.trueNorthMetrics.writeOffRate.trend}
              delta={data.trueNorthMetrics.writeOffRate.delta}
              deltaLabel="%"
              status={data.trueNorthMetrics.writeOffRate.status}
              description="Revenue lost as % of charges"
              onClick={() => handleMetricClick('writeOff')}
            />
          </div>
        </section>

        {/* Section: Drill-Down Insights */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={16} className="text-amber-600" />
            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
              AR Days Drivers
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AgingBuckets
              buckets={data.arDaysDrivers.agingBuckets}
            />

            <DrillDownList
              title="Top Payers by AR Days"
              items={data.arDaysDrivers.topPayers.map(p => ({
                name: p.payer,
                value: p.volume,
                percent: (p.arDays / 50) * 100, // Normalize for visual
                highlight: p.arDays > 40,
              }))}
              formatValue={(val) => `${data.arDaysDrivers.topPayers.find(p => p.volume === val)?.arDays || 0} days`}
            />
          </div>

          {/* Supporting Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="metric-card p-4">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wide block mb-1">
                Clean Claim Rate
              </span>
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                {data.arDaysDrivers.cleanClaimRate}%
              </span>
              <span className="text-xs text-amber-600 font-medium">Below 95% target</span>
            </div>

            <div className="metric-card p-4">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wide block mb-1">
                Rework Loop Count
              </span>
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                {data.arDaysDrivers.reworkLoopCount}
              </span>
              <span className="text-xs text-slate-500">touches per claim</span>
            </div>

            <div className="metric-card p-4">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wide block mb-1">
                Cash Velocity
              </span>
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                {data.trueNorthMetrics.cashCollectionVelocity.value} days
              </span>
              <span className="text-xs text-emerald-600 font-medium">On target</span>
            </div>

            <div className="metric-card p-4">
              <span className="text-xs font-medium text-slate-500 uppercase tracking-wide block mb-1">
                Avg Daily Revenue
              </span>
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                ${(data.grossCharges.averageDailyRevenue / 1000).toFixed(0)}K
              </span>
              <span className="text-xs text-slate-500">per day</span>
            </div>
          </div>
        </section>

        {/* Section: Write-Off Analysis */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} className="text-red-600" />
            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
              Write-Off Analysis
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <WriteOffBreakdown
              categories={data.writeOffDrivers.byCategory}
              collectible={data.writeOffDrivers.collectibleVsDiscretionary.collectible}
              discretionary={data.writeOffDrivers.collectibleVsDiscretionary.discretionary}
            />

            <DrillDownList
              title="Write-Offs by Payer"
              items={data.writeOffDrivers.byPayer.map(p => ({
                name: p.payer,
                value: p.value,
                percent: p.percent,
                highlight: p.percent > 25,
              }))}
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-slate-200">
          <p className="text-xs text-slate-400 text-center">
            Data refreshed December 26, 2024 at 9:00 AM PST •
            <a href="#" className="text-indigo-600 hover:underline ml-1">View data sources</a>
          </p>
        </footer>
      </main>

      {/* Metric Drill-Down Modal */}
      <MetricDrillDown
        isOpen={isDrillDownOpen}
        onClose={() => setIsDrillDownOpen(false)}
        metricType={selectedMetric}
        data={drillDownData}
      />
    </div>
  );
}
