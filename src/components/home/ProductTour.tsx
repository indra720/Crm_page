import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import {
  Layers,
  Users,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Mail,
  PhoneCall,
  Clock,
  Workflow,
  FileText,
} from 'lucide-react';

export const ProductTour: React.FC = () => {
  const [tourTab, setTourTab] = useState<'pipeline' | 'contact' | 'workflow' | 'quotes' | 'forecast'>('pipeline');

  return (
    <section id="tour" className="py-20 bg-[#F3F8FF] border-t border-[#E2E8F0]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="INTERACTIVE PRODUCT TOUR"
          title="Experience the Interface Built"
          highlight="for Rapid Sales Velocity"
          description="Take a hands-on look inside Nexus CRM. Clean, intuitive workspaces that help your team focus on revenue-generating conversations instead of manual administration."
        />

        {/* Tab Controls */}
        <div className="mt-12 flex justify-center">
          <div className="bg-white p-1.5 rounded-2xl border border-[#E2E8F0] shadow-soft-sm inline-flex flex-wrap justify-center gap-1">
            <button
              onClick={() => setTourTab('pipeline')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                tourTab === 'pipeline'
                  ? 'bg-[#0B5FFF] text-white shadow-soft-sm'
                  : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F8FF]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Visual Pipeline</span>
            </button>

            <button
              onClick={() => setTourTab('contact')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                tourTab === 'contact'
                  ? 'bg-[#0B5FFF] text-white shadow-soft-sm'
                  : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F8FF]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Contact 360°</span>
            </button>

            <button
              onClick={() => setTourTab('workflow')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                tourTab === 'workflow'
                  ? 'bg-[#0B5FFF] text-white shadow-soft-sm'
                  : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F8FF]'
              }`}
            >
              <Workflow className="w-4 h-4" />
              <span>Automations</span>
            </button>

            <button
              onClick={() => setTourTab('quotes')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                tourTab === 'quotes'
                  ? 'bg-[#0B5FFF] text-white shadow-soft-sm'
                  : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F8FF]'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Quotes & CPQ</span>
            </button>

            <button
              onClick={() => setTourTab('forecast')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                tourTab === 'forecast'
                  ? 'bg-[#0B5FFF] text-white shadow-soft-sm'
                  : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F8FF]'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>AI Forecast</span>
            </button>
          </div>
        </div>

        {/* Tour Display Frame */}
        <div className="mt-8">
          <Card className="p-4 sm:p-8 bg-white border border-[#E2E8F0] shadow-soft-xl rounded-2xl overflow-hidden">
            {/* TAB 1: Visual Pipeline */}
            {tourTab === 'pipeline' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#0F172A]">
                      Enterprise Deals Pipeline
                    </h4>
                    <p className="text-xs text-[#64748B]">
                      Drag and drop deals across stages with automatic probability calculation.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0B5FFF] bg-[#E6F0FF] px-3 py-1.5 rounded-lg border border-[#0B5FFF]/20">
                    <Sparkles className="w-3.5 h-3.5" /> Total Pipeline: $432,500
                  </div>
                </div>

                {/* 4 Pipeline Stage Columns */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Stage 1: Lead In */}
                  <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0] space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-2">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#64748B]"></span>
                        Lead In (3)
                      </span>
                      <span className="text-[#64748B] text-[11px]">$48k</span>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-[#E2E8F0] shadow-soft-sm space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-[#0F172A]">Starlight AI</span>
                        <span className="text-[10px] text-[#0B5FFF] bg-[#E6F0FF] font-bold px-1.5 py-0.5 rounded">
                          $16,000
                        </span>
                      </div>
                      <p className="text-[11px] text-[#64748B]">Inbound Web Demo Request</p>
                      <div className="flex items-center justify-between text-[10px] text-[#94A3B8] pt-1 border-t border-[#E2E8F0]">
                        <span>Marcus V.</span>
                        <span className="text-[#F59E0B] font-medium">Follow up today</span>
                      </div>
                    </div>
                  </div>

                  {/* Stage 2: Demo Scheduled */}
                  <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0] space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-2">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#00B2FF]"></span>
                        Demo Completed (4)
                      </span>
                      <span className="text-[#64748B] text-[11px]">$94k</span>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-[#E2E8F0] shadow-soft-sm space-y-2 border-l-4 border-l-[#00B2FF]">
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-[#0F172A]">HyperCloud Networks</span>
                        <span className="text-[10px] text-[#0B5FFF] bg-[#E6F0FF] font-bold px-1.5 py-0.5 rounded">
                          $34,500
                        </span>
                      </div>
                      <p className="text-[11px] text-[#64748B]">Demo praised by VP Eng</p>
                      <div className="flex items-center justify-between text-[10px] text-[#94A3B8] pt-1 border-t border-[#E2E8F0]">
                        <span>Sarah M.</span>
                        <span className="text-[#16A34A] font-bold">Proposal queued</span>
                      </div>
                    </div>
                  </div>

                  {/* Stage 3: Proposal / Negotiation */}
                  <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0] space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-2">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#0B5FFF]"></span>
                        Negotiation (2)
                      </span>
                      <span className="text-[#64748B] text-[11px]">$82k</span>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-[#0B5FFF]/40 shadow-soft-sm space-y-2 ring-1 ring-[#0B5FFF]/20">
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-[#0F172A]">Vertex Media</span>
                        <span className="text-[10px] text-[#0B5FFF] bg-[#E6F0FF] font-bold px-1.5 py-0.5 rounded">
                          $48,000
                        </span>
                      </div>
                      <p className="text-[11px] text-[#64748B]">Legal review underway</p>
                      <div className="flex items-center justify-between text-[10px] text-[#94A3B8] pt-1 border-t border-[#E2E8F0]">
                        <span>David P.</span>
                        <span className="text-[#0B5FFF] font-bold">85% Win Prob</span>
                      </div>
                    </div>
                  </div>

                  {/* Stage 4: Closed Won */}
                  <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0] space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-[#16A34A] border-b border-[#E2E8F0] pb-2">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
                        Closed Won (6)
                      </span>
                      <span className="text-[#16A34A] text-[11px] font-bold">$208k</span>
                    </div>

                    <div className="bg-[#DCFCE7]/40 p-3 rounded-lg border border-[#16A34A]/30 shadow-soft-sm space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-[#0F172A]">Apex Global Tech</span>
                        <span className="text-[10px] text-[#16A34A] bg-[#DCFCE7] font-bold px-1.5 py-0.5 rounded">
                          $48,500
                        </span>
                      </div>
                      <p className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Signed & Activated
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Contact 360 */}
            {tourTab === 'contact' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&q=80"
                      alt="Rachel Steinberg"
                      className="w-12 h-12 rounded-xl object-cover border border-[#E2E8F0]"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-[#0F172A]">Rachel Steinberg</h4>
                      <p className="text-xs text-[#64748B]">VP of Sales at CloudScale Technologies • Decision Maker</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#16A34A] bg-[#DCFCE7] px-3 py-1 rounded-full">
                      High Engagement Score (96/100)
                    </span>
                  </div>
                </div>

                {/* Contact Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Unified Activity Timeline
                    </h5>

                    <div className="space-y-2.5">
                      <div className="flex items-start gap-3 p-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                        <div className="p-1.5 rounded-lg bg-[#E6F0FF] text-[#0B5FFF]">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div className="text-xs flex-1">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-[#0F172A]">Proposal Email Opened (3x)</span>
                            <span className="text-[10px] text-[#94A3B8]">18 mins ago</span>
                          </div>
                          <p className="text-[#64748B] mt-0.5">Rachel viewed the Enterprise Tier quote and shared with finance.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 rounded-xl border border-[#E2E8F0] bg-white">
                        <div className="p-1.5 rounded-lg bg-[#DCFCE7] text-[#16A34A]">
                          <PhoneCall className="w-4 h-4" />
                        </div>
                        <div className="text-xs flex-1">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-[#0F172A]">Discovery Call Logged</span>
                            <span className="text-[10px] text-[#94A3B8]">Yesterday</span>
                          </div>
                          <p className="text-[#64748B] mt-0.5">Call duration 32m. Discussed 50-seat rollout and SSO integration requirements.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Summary Box */}
                  <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3 text-xs">
                    <h5 className="font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-2">
                      Account Intelligence
                    </h5>
                    <div className="space-y-2 text-[#64748B]">
                      <div className="flex justify-between">
                        <span>Company Size:</span>
                        <span className="font-semibold text-[#0F172A]">180-250 reps</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Current CRM:</span>
                        <span className="font-semibold text-[#0F172A]">Salesforce (Legacy)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Annual Value:</span>
                        <span className="font-bold text-[#0B5FFF]">$48,000 / yr</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Target Close:</span>
                        <span className="font-semibold text-[#0F172A]">Oct 15, 2026</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Visual Automation Workflow Builder */}
            {tourTab === 'workflow' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#0F172A]">
                      Visual Automation & Sequence Builder
                    </h4>
                    <p className="text-xs text-[#64748B]">
                      Auto-trigger follow-ups, Slack alerts, and stage transfers without manual work.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#16A34A] bg-[#DCFCE7] px-3 py-1 rounded-full">
                    Active Sequence: 94 Leads Enrolled
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  {/* Step 1 */}
                  <div className="p-4 rounded-xl border-2 border-[#0B5FFF] bg-white shadow-soft-sm space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-[#0B5FFF] uppercase text-[10px]">Trigger</span>
                      <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                    </div>
                    <div className="font-bold text-sm text-[#0F172A]">Inbound Form Submitted</div>
                    <p className="text-[11px] text-[#64748B]">Website contact request with Company Size &gt; 50 reps</p>
                  </div>

                  {/* Step 2 */}
                  <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-[#64748B] uppercase text-[10px]">Action 1</span>
                      <span className="text-[10px] text-[#0B5FFF] font-bold">Instant</span>
                    </div>
                    <div className="font-bold text-sm text-[#0F172A]">AI Lead Enrichment</div>
                    <p className="text-[11px] text-[#64748B]">Score lead intent &amp; assign round-robin to Senior Rep</p>
                  </div>

                  {/* Step 3 */}
                  <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-[#64748B] uppercase text-[10px]">Action 2</span>
                      <span className="text-[10px] text-[#00B2FF] font-bold">+5 mins</span>
                    </div>
                    <div className="font-bold text-sm text-[#0F172A]">Send Intro Calendar Link</div>
                    <p className="text-[11px] text-[#64748B]">Personalized email with rep's Calendly / booking URL</p>
                  </div>

                  {/* Step 4 */}
                  <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-[#64748B] uppercase text-[10px]">Action 3</span>
                      <span className="text-[10px] text-[#16A34A] font-bold">+2 days</span>
                    </div>
                    <div className="font-bold text-sm text-[#0F172A]">Slack Deal Alert</div>
                    <p className="text-[11px] text-[#64748B]">Notify #sales-wins channel and schedule phone task</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Quotes & CPQ Invoicing */}
            {tourTab === 'quotes' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#0F172A]">
                      CPQ Proposal &amp; Digital Contract E-Signature
                    </h4>
                    <p className="text-xs text-[#64748B]">
                      Build beautiful quotes with dynamic pricing line items and collect legal signatures in minutes.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#0B5FFF] bg-[#E6F0FF] px-3 py-1 rounded-full border border-[#0B5FFF]/20">
                    Quote #NX-2026-884
                  </span>
                </div>

                <div className="p-4 sm:p-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
                    <div>
                      <span className="font-extrabold text-sm text-[#0F172A] block">
                        Client: Apex Global Technologies
                      </span>
                      <p className="text-xs text-[#64748B]">Attention: Marcus Vance, VP Sales</p>
                    </div>
                    <div className="self-start sm:self-auto">
                      <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#16A34A] bg-[#DCFCE7] px-2.5 sm:px-3 py-1 rounded-full whitespace-nowrap border border-[#16A34A]/20">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Legally Signed (ESIGN Verified)
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between py-1.5 border-b border-[#E2E8F0] gap-2">
                      <span className="font-medium text-[#0F172A]">Nexus CRM Enterprise Plan (50 Seats)</span>
                      <span className="font-bold text-[#0F172A] shrink-0">$32,000 / yr</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5 border-b border-[#E2E8F0] gap-2">
                      <span className="font-medium text-[#0F172A]">Dedicated CSM &amp; Onboarding</span>
                      <span className="font-bold text-[#0F172A] shrink-0">$4,000</span>
                    </div>
                    <div className="flex items-center justify-between py-1 text-[#16A34A] font-semibold">
                      <span>Annual Volume Discount (15%)</span>
                      <span className="shrink-0">-$4,000</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#0F172A] text-sm font-extrabold text-[#0F172A]">
                      <span>Total Annual Contract Value (ACV)</span>
                      <span className="text-[#0B5FFF] text-base shrink-0">$32,000</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: AI Forecasting */}
            {tourTab === 'forecast' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <h4 className="text-lg font-bold text-[#0F172A]">
                      Quarterly Revenue Forecasting Engine
                    </h4>
                    <p className="text-xs text-[#64748B]">
                      Combines historical rep closing speed and weighted deal probabilities.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#16A34A] bg-[#DCFCE7] px-3 py-1.5 rounded-lg">
                    Projected: $540k (108% of Target)
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-1">
                    <span className="text-xs text-[#64748B] font-medium">Committed Revenue</span>
                    <div className="text-2xl font-extrabold text-[#0F172A]">$310,000</div>
                    <span className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> In contract or closed
                    </span>
                  </div>

                  <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-1">
                    <span className="text-xs text-[#64748B] font-medium">Best Case Revenue</span>
                    <div className="text-2xl font-extrabold text-[#0B5FFF]">$585,000</div>
                    <span className="text-[11px] text-[#0B5FFF] font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Includes 80%+ deals
                    </span>
                  </div>

                  <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-1">
                    <span className="text-xs text-[#64748B] font-medium">Average Deal Cycle</span>
                    <div className="text-2xl font-extrabold text-[#0A1F6B]">14.2 Days</div>
                    <span className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> -3.4 days faster
                    </span>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};
