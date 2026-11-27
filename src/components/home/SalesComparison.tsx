import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Check, X, Sparkles } from 'lucide-react';

export const SalesComparison: React.FC = () => {
  const comparisonRows = [
    {
      feature: 'Built-in VoIP Dialer & Call Recording',
      nexus: 'Included with local caller ID & AI transcripts',
      legacy: 'Requires expensive 3rd-party add-on ($75/rep/mo)',
    },
    {
      feature: 'Automatic 2-Way Email & Meeting Sync',
      nexus: 'Native Gmail, Outlook & Calendar auto-logging',
      legacy: 'Manual BCC email logging & clunky browser plugins',
    },
    {
      feature: 'Sales Workflow & Email Drip Sequences',
      nexus: 'Visual drag-and-drop builder with zero code',
      legacy: 'Complex developer scripting or separate marketing tool',
    },
    {
      feature: 'Quotes, Proposals & Digital E-Signatures',
      nexus: '1-click PDF quote generation with Stripe payments',
      legacy: 'Requires DocuSign / PandaDoc integrations',
    },
    {
      feature: 'Setup & Team Onboarding Speed',
      nexus: 'Fully deployed and live in under 25 minutes',
      legacy: '3 to 6 months of expensive IT consultant setups',
    },
    {
      feature: 'Mobile App for Field & Remote Sales',
      nexus: 'Fast native iOS/Android with offline contact access',
      legacy: 'Slow, bloated desktop view scaled down to mobile',
    },
  ];

  return (
    <section className="py-20 bg-[#F3F8FF] border-t border-[#E2E8F0]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="WHY SALES TEAMS SWITCH"
          title="Built for High-Velocity Reps,"
          highlight="Not Admin Busywork"
          description="Most CRMs were designed in 2004 for middle managers who love filing reports. Nexus Sales CRM was built for modern sales reps who want to close deals."
        />

        <div className="mt-12 overflow-x-auto no-scrollbar">
          <Card className="min-w-[620px] p-6 sm:p-8 border border-[#E2E8F0] shadow-soft-md bg-white">
            <div className="grid grid-cols-12 pb-4 border-b border-[#E2E8F0] text-xs sm:text-sm font-bold uppercase tracking-wider">
              <div className="col-span-5 text-[#64748B]">Core Sales Capability</div>
              <div className="col-span-4 text-[#0B5FFF] flex items-center gap-1.5 font-extrabold">
                <Sparkles className="w-4 h-4 text-[#0B5FFF]" /> Nexus Sales CRM
              </div>
              <div className="col-span-3 text-[#94A3B8]">Legacy CRMs &amp; Spreadsheets</div>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {comparisonRows.map((row, i) => (
                <div key={i} className="grid grid-cols-12 py-4 items-center text-xs sm:text-sm gap-2">
                  <div className="col-span-5 font-bold text-[#0F172A] pr-2">
                    {row.feature}
                  </div>
                  <div className="col-span-4 flex items-start gap-2 text-[#0F172A] font-medium pr-2">
                    <div className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>{row.nexus}</span>
                  </div>
                  <div className="col-span-3 flex items-start gap-2 text-[#64748B]">
                    <div className="w-5 h-5 rounded-full bg-[#FEE2E2] text-[#EF4444] flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-xs text-[#64748B]">{row.legacy}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
