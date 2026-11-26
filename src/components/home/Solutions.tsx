import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { SOLUTIONS } from '../../data/mockData';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

export const Solutions: React.FC = () => {
  const [activeSolutionId, setActiveSolutionId] = useState(SOLUTIONS[0].id);
  const activeSolution = SOLUTIONS.find((s) => s.id === activeSolutionId) || SOLUTIONS[0];

  return (
    <section id="solutions" className="py-20 bg-white border-t border-[#E2E8F0]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="TAILORED SOLUTIONS"
          title="Designed for Every Stage of"
          highlight="Your Business Growth"
          description="Whether you are an ambitious startup closing your first round of deals or an established business optimizing a 50-person sales floor, Nexus CRM adapts to your rhythm."
        />

        {/* Tab Buttons */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {SOLUTIONS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSolutionId(item.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 border ${
                activeSolutionId === item.id
                  ? 'bg-[#0A1F6B] text-white border-[#0A1F6B] shadow-soft-sm'
                  : 'bg-[#F3F8FF] text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A] hover:bg-[#E6F0FF]'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Tab Content Display */}
        <div className="mt-10">
          <Card className="p-8 sm:p-12 border border-[#E2E8F0] bg-gradient-to-br from-white to-[#F3F8FF]/50 shadow-soft-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#0B5FFF] uppercase tracking-wider block mb-2">
                    {activeSolution.title}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                    {activeSolution.subtitle}
                  </h3>
                </div>

                <p className="text-base text-[#64748B] leading-relaxed">
                  {activeSolution.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {activeSolution.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-[#0F172A]">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Button
                    variant="navy"
                    size="md"
                    iconRight={<ArrowRight className="w-4 h-4" />}
                    onClick={() => {
                      const el = document.getElementById('pricing');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Start Free Trial for this Role
                  </Button>
                  <span className="text-xs text-[#64748B] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#0B5FFF]" />
                    Instant pre-configured workspace template
                  </span>
                </div>
              </div>

              {/* Right Column: Key Metric Highlight (5 cols) */}
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] shadow-soft-sm space-y-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#E6F0FF] flex items-center justify-center text-[#0B5FFF]">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>

                <div>
                  <div className="text-4xl sm:text-5xl font-extrabold text-[#0B5FFF] tracking-tight">
                    {activeSolution.metric.value}
                  </div>
                  <div className="text-sm font-bold text-[#0F172A] mt-1">
                    {activeSolution.metric.label}
                  </div>
                </div>

                <p className="text-xs text-[#64748B] leading-relaxed border-t border-[#E2E8F0] pt-4">
                  Data measured across 850+ active teams after adopting Nexus CRM workflows for 90 days.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
