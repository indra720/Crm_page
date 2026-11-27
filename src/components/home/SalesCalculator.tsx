import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import {
  TrendingUp,
  Clock,
  Zap,
  ArrowRight,
  ShieldCheck,
  Calculator,
} from 'lucide-react';

export const SalesCalculator: React.FC = () => {
  const [repsCount, setRepsCount] = useState<number>(8);
  const [avgDealSize, setAvgDealSize] = useState<number>(12500);
  const [dealsPerMonth, setDealsPerMonth] = useState<number>(4);

  // Calculations based on 34% average win-rate boost & 3.5 hrs saved per rep per week
  const monthlyRevenue = repsCount * avgDealSize * dealsPerMonth;
  const projectedRevenueBoost = Math.round(monthlyRevenue * 0.34);
  const annualRevenueBoost = projectedRevenueBoost * 12;
  const hoursSavedMonthly = Math.round(repsCount * 3.8 * 4.2); // ~16 hrs per rep/mo
  const fasterCycleDays = 14;

  return (
    <section id="calculator" className="py-20 bg-white border-t border-[#E2E8F0]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="SALES ROI & REVENUE CALCULATOR"
          badgeIcon={<Calculator className="w-3.5 h-3.5 text-[#0B5FFF]" />}
          title="Calculate Your Sales Team's"
          highlight="Revenue Potential"
          description="See how much additional pipeline revenue and rep productivity your sales team can unlock within 90 days of deploying Nexus Sales CRM."
        />

        <div className="mt-12">
          <Card className="p-6 sm:p-10 lg:p-12 border border-[#E2E8F0] bg-gradient-to-br from-white via-[#F8FAFC] to-[#F3F8FF] shadow-soft-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Interactive Sliders (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                    Your Current Sales Operation
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                    Adjust the sliders below to match your sales team's current headcount and metrics:
                  </p>
                </div>

                {/* Slider 1: Number of Sales Reps */}
                <div className="space-y-2 p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-soft-sm">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-bold text-[#0F172A]">Sales Reps on Team:</span>
                    <span className="text-[#0B5FFF] font-extrabold text-base bg-[#E6F0FF] px-2.5 py-0.5 rounded-lg border border-[#0B5FFF]/20">
                      {repsCount} Reps
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    step="1"
                    value={repsCount}
                    onChange={(e) => setRepsCount(Number(e.target.value))}
                    className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#0B5FFF]"
                  />
                  <div className="flex justify-between text-[10px] text-[#94A3B8]">
                    <span>1 Rep (Lean Founder)</span>
                    <span>25 Reps</span>
                    <span>50+ Reps (Scale-up)</span>
                  </div>
                </div>

                {/* Slider 2: Average Deal Size ($) */}
                <div className="space-y-2 p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-soft-sm">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-bold text-[#0F172A]">Average Deal Value:</span>
                    <span className="text-[#0B5FFF] font-extrabold text-base bg-[#E6F0FF] px-2.5 py-0.5 rounded-lg border border-[#0B5FFF]/20">
                      ${avgDealSize.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="500"
                    value={avgDealSize}
                    onChange={(e) => setAvgDealSize(Number(e.target.value))}
                    className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#0B5FFF]"
                  />
                  <div className="flex justify-between text-[10px] text-[#94A3B8]">
                    <span>$1,000 (Self-serve)</span>
                    <span>$25,000 (Mid-Market)</span>
                    <span>$50,000+ (Enterprise)</span>
                  </div>
                </div>

                {/* Slider 3: Closed Deals per Rep / Month */}
                <div className="space-y-2 p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-soft-sm">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-bold text-[#0F172A]">Deals Closed per Rep / Month:</span>
                    <span className="text-[#0B5FFF] font-extrabold text-base bg-[#E6F0FF] px-2.5 py-0.5 rounded-lg border border-[#0B5FFF]/20">
                      {dealsPerMonth} Deals / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="1"
                    value={dealsPerMonth}
                    onChange={(e) => setDealsPerMonth(Number(e.target.value))}
                    className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#0B5FFF]"
                  />
                  <div className="flex justify-between text-[10px] text-[#94A3B8]">
                    <span>1 Deal / mo</span>
                    <span>10 Deals / mo</span>
                    <span>20+ Deals / mo</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Calculated Impact Display (5 cols) */}
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border-2 border-[#0B5FFF]/40 shadow-soft-xl space-y-6 text-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#DCFCE7] text-[#16A34A] border border-[#16A34A]/20">
                  <Zap className="w-3.5 h-3.5" />
                  PROJECTED SALES IMPACT
                </div>

                <div className="space-y-1">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#64748B] block">
                    Additional Annual Pipeline Revenue:
                  </span>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B5FFF] tracking-tight">
                    +${annualRevenueBoost.toLocaleString()}
                  </div>
                  <p className="text-xs text-[#16A34A] font-bold">
                    +${projectedRevenueBoost.toLocaleString()} / month in newly won sales
                  </p>
                </div>

                {/* 2 Key Productivity Cards */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-left">
                  <div className="bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-[#64748B]">
                      <Clock className="w-3.5 h-3.5 text-[#0B5FFF]" />
                      <span>Admin Time Saved</span>
                    </div>
                    <div className="text-lg font-extrabold text-[#0F172A] mt-1">
                      {hoursSavedMonthly} hrs / mo
                    </div>
                    <span className="text-[10px] text-[#94A3B8]">Auto-logged calls &amp; emails</span>
                  </div>

                  <div className="bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-[#64748B]">
                      <TrendingUp className="w-3.5 h-3.5 text-[#16A34A]" />
                      <span>Deal Velocity</span>
                    </div>
                    <div className="text-lg font-extrabold text-[#16A34A] mt-1">
                      -{fasterCycleDays} Days
                    </div>
                    <span className="text-[10px] text-[#94A3B8]">Faster close cycle</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Button
                    variant="navy"
                    size="md"
                    className="w-full justify-center shadow-soft-sm"
                    iconRight={<ArrowRight className="w-4 h-4" />}
                    onClick={() => {
                      const el = document.getElementById('pricing');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Unlock This Revenue with Free Trial
                  </Button>
                  <p className="text-[11px] text-[#94A3B8] mt-2 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                    Based on verified 90-day benchmarks across 14,000+ sales teams
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
