import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { HERO_MOCK_DEALS, MOCK_LEADS, REP_LEADERBOARD } from '../../data/mockData';
import { useModals } from '../../context/ModalContext';
import {
  ArrowRight,
  Play,
  CheckCircle2,
  Star,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  Layers,
  Search,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  PhoneCall,
  UserCheck,
  Flame,
  Mic,
  PhoneOff,
  Clock,
  Workflow,
  FileText,
} from 'lucide-react';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'leads' | 'dialer' | 'leaderboard'>('pipeline');
  const [callDuration, setCallDuration] = useState('02:45');
  const [searchQuery, setSearchQuery] = useState('');
  const { openTrialModal } = useModals();

  const filteredDeals = HERO_MOCK_DEALS.filter(
    (d) =>
      d.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLeads = MOCK_LEADS.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="home" className="relative pt-24 pb-14 md:pt-32 md:pb-20 overflow-hidden bg-grid-pattern">
      {/* Soft gradient glow in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1720px] h-[650px] hero-glow pointer-events-none -z-10" />

      {/* Full width container without restrictive side margins */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content (5 cols on wide screens) */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            {/* Small badge */}
            <div className="inline-flex justify-center lg:justify-start">
              <Badge
                variant="blue"
                icon={<ShieldCheck className="w-3.5 h-3.5 text-[#0B5FFF]" />}
                className="animate-in fade-in duration-300"
              >
                HIGH-VELOCITY SALES CRM
              </Badge>
            </div>

            {/* Main headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-[1.12]">
              Build Better Relationships.{' '}
              <span className="text-[#0B5FFF] relative inline-block">
                Grow Faster.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#00B2FF]/40 -z-10"
                  viewBox="0 0 250 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 9C60 3 190 3 247 9"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Manage your contacts, track deals through custom pipeline stages, auto-log calls and emails, and hit your revenue targets — all from one intuitive CRM built specifically for sales teams.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                iconRight={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto shadow-glow-primary"
                onClick={() => openTrialModal('Starter')}
              >
                Start Free Today
              </Button>

              <Button
                variant="outline"
                size="lg"
                iconLeft={<Play className="w-4 h-4 text-[#0B5FFF] fill-[#0B5FFF]/20" />}
                className="w-full sm:w-auto"
                onClick={() => {
                  const el = document.getElementById('modules');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Features
              </Button>
            </div>

            {/* Sub-benefits row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-2 text-xs text-[#64748B] font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                No credit card required
              </span>
              <span className="hidden sm:inline text-[#CBD5E1]">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                Easy setup in 5 mins
              </span>
              <span className="hidden sm:inline text-[#CBD5E1]">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                Built for growing businesses
              </span>
            </div>

            {/* Trust Indicator */}
            <div className="pt-4 border-t border-[#E2E8F0]/80 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-2">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces&q=80"
                  alt="User avatar 1"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces&q=80"
                  alt="User avatar 2"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop&crop=faces&q=80"
                  alt="User avatar 3"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=64&h=64&fit=crop&crop=faces&q=80"
                  alt="User avatar 4"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                  <span className="text-xs font-bold text-[#0F172A] ml-1">4.9 / 5</span>
                </div>
                <p className="text-xs text-[#64748B]">
                  Trusted by growing teams and businesses.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content: Comprehensive Real CRM Product Preview (7 cols) */}
          <div className="lg:col-span-7 relative">
            {/* Ambient blue glow behind mockup */}
            <div className="absolute -inset-2 bg-gradient-to-r from-[#0B5FFF]/20 via-[#00B2FF]/20 to-[#0A1F6B]/15 rounded-3xl blur-2xl -z-10 transform scale-98" />

            {/* Browser Window Frame */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-soft-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
              {/* Browser Header Bar */}
              <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#EF4444]/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#F59E0B]/80 inline-block"></span>
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#10B981]/80 inline-block"></span>
                </div>

                <div className="flex items-center gap-1.5 bg-white border border-[#E2E8F0] px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-xs text-[#64748B] flex-1 max-w-[150px] sm:max-w-[240px] justify-center min-w-0">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#16A34A] inline-block shrink-0"></span>
                  <span className="truncate">app.nexus-crm.com/{activeTab}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#64748B] shrink-0">
                  <span className="hidden md:inline font-semibold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full text-[10px]">
                    Live Synced
                  </span>
                  <div className="w-6 h-6 rounded-full bg-[#0B5FFF] text-white flex items-center justify-center font-bold text-[10px] shrink-0 shadow-sm">
                    NC
                  </div>
                </div>
              </div>

              {/* Main CRM Application View */}
              <div className="grid grid-cols-12 min-h-[480px]">
                {/* Full CRM Sidebar (3 cols on tablet/desktop) */}
                <div className="col-span-3 sm:col-span-3 bg-[#F8FAFC] border-r border-[#E2E8F0] p-2.5 space-y-3 hidden sm:block">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] px-2 pt-1">
                    CRM Workspace
                  </div>

                  <div className="space-y-1">
                    <button
                      onClick={() => setActiveTab('pipeline')}
                      className={`w-full relative flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 text-left active:scale-[0.98] ${
                        activeTab === 'pipeline'
                          ? 'text-white shadow-soft-sm'
                          : 'text-[#64748B] hover:bg-[#E2E8F0]/60 hover:text-[#0F172A]'
                      }`}
                    >
                      {activeTab === 'pipeline' && (
                        <motion.div
                          layoutId="hero-sidebar-active"
                          className="absolute inset-0 bg-[#0B5FFF] rounded-lg shadow-sm"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        />
                      )}
                      <Layers className="w-3.5 h-3.5 shrink-0 relative z-10" />
                      <span className="truncate relative z-10">Deals Pipeline</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('leads')}
                      className={`w-full relative flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 text-left active:scale-[0.98] ${
                        activeTab === 'leads'
                          ? 'text-white shadow-soft-sm'
                          : 'text-[#64748B] hover:bg-[#E2E8F0]/60 hover:text-[#0F172A]'
                      }`}
                    >
                      {activeTab === 'leads' && (
                        <motion.div
                          layoutId="hero-sidebar-active"
                          className="absolute inset-0 bg-[#0B5FFF] rounded-lg shadow-sm"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        />
                      )}
                      <UserCheck className="w-3.5 h-3.5 shrink-0 relative z-10" />
                      <span className="truncate relative z-10">Leads & Scoring</span>
                      <span className="ml-auto text-[9px] bg-[#DCFCE7] text-[#16A34A] px-1 rounded font-bold relative z-10">
                        Hot
                      </span>
                    </button>

                    <button
                      onClick={() => setActiveTab('dialer')}
                      className={`w-full relative flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 text-left active:scale-[0.98] ${
                        activeTab === 'dialer'
                          ? 'text-white shadow-soft-sm'
                          : 'text-[#64748B] hover:bg-[#E2E8F0]/60 hover:text-[#0F172A]'
                      }`}
                    >
                      {activeTab === 'dialer' && (
                        <motion.div
                          layoutId="hero-sidebar-active"
                          className="absolute inset-0 bg-[#0B5FFF] rounded-lg shadow-sm"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        />
                      )}
                      <PhoneCall className="w-3.5 h-3.5 shrink-0 relative z-10" />
                      <span className="truncate relative z-10">VoIP Dialer</span>
                      <span className="ml-auto w-2 h-2 rounded-full bg-[#16A34A] animate-ping relative z-10" />
                    </button>

                    <button
                      onClick={() => setActiveTab('leaderboard')}
                      className={`w-full relative flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 text-left active:scale-[0.98] ${
                        activeTab === 'leaderboard'
                          ? 'text-white shadow-soft-sm'
                          : 'text-[#64748B] hover:bg-[#E2E8F0]/60 hover:text-[#0F172A]'
                      }`}
                    >
                      {activeTab === 'leaderboard' && (
                        <motion.div
                          layoutId="hero-sidebar-active"
                          className="absolute inset-0 bg-[#0B5FFF] rounded-lg shadow-sm"
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        />
                      )}
                      <BarChart3 className="w-3.5 h-3.5 shrink-0 relative z-10" />
                      <span className="truncate relative z-10">Leaderboard</span>
                    </button>
                  </div>

                  {/* Secondary CRM Navigation Modules */}
                  <div className="pt-2 border-t border-[#E2E8F0] space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] px-2">
                      Tools
                    </div>
                    <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg text-[11px] text-[#64748B]">
                      <Workflow className="w-3 h-3 text-[#0B5FFF]" />
                      <span className="truncate">Automations</span>
                    </div>
                    <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg text-[11px] text-[#64748B]">
                      <FileText className="w-3 h-3 text-[#00B2FF]" />
                      <span className="truncate">Quotes & CPQ</span>
                    </div>
                  </div>

                  {/* Monthly Team Quota Gauge */}
                  <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5 bg-white p-2 rounded-xl border border-[#E2E8F0]/80">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#64748B] font-medium">Team Target</span>
                      <span className="text-[#0B5FFF] font-bold">88.4%</span>
                    </div>
                    <div className="w-full bg-[#E2E8F0] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-[#0B5FFF] to-[#00B2FF] h-full rounded-full w-[88.4%]"></div>
                    </div>
                    <p className="text-[10px] text-[#94A3B8]">$384,200 of $435k reached</p>
                  </div>
                </div>

                {/* Main Viewport (9 cols desktop, 12 cols mobile) */}
                <div className="col-span-12 sm:col-span-9 p-4 space-y-3.5 bg-white">
                  {/* Top CRM Toolbar: Search, Filters, New Deal */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
                    <div className="relative w-full sm:max-w-[220px]">
                      <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search deals, leads..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-2 py-1.5 sm:py-1 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#0B5FFF] text-[#0F172A]"
                      />
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-1.5 w-full sm:w-auto">
                      {/* Mobile tab pill selector with layoutId spring */}
                      <div className="flex sm:hidden bg-[#F3F8FF] p-0.5 rounded-lg text-[10px] border border-[#E2E8F0]">
                        {(['pipeline', 'leads', 'dialer'] as const).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={`relative px-2.5 py-1 rounded font-semibold capitalize transition-colors duration-150 active:scale-[0.96] ${
                              activeTab === tab ? 'text-white' : 'text-[#64748B]'
                            }`}
                          >
                            {activeTab === tab && (
                              <motion.div
                                layoutId="hero-mobile-tab-pill"
                                className="absolute inset-0 bg-[#0B5FFF] rounded shadow-sm"
                                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                              />
                            )}
                            <span className="relative z-10">{tab}</span>
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => openTrialModal('Starter')}
                        className="bg-[#0A1F6B] text-white text-xs px-2.5 py-1 rounded-lg hover:bg-[#142E8C] transition-colors flex items-center gap-1 font-semibold shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Lead</span>
                      </button>
                    </div>
                  </div>

                  {/* 3 Metric Summary Stats */}
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <div className="bg-[#F8FAFC] p-2 sm:p-2.5 rounded-xl border border-[#E2E8F0]">
                      <div className="flex items-center justify-between text-[#64748B]">
                        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-tight">Pipeline</span>
                        <DollarSign className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#0B5FFF]" />
                      </div>
                      <div className="text-xs sm:text-base font-extrabold text-[#0F172A] mt-0.5 truncate">$384,200</div>
                      <div className="text-[8px] sm:text-[10px] text-[#16A34A] font-semibold flex items-center gap-0.5 whitespace-nowrap">
                        <TrendingUp className="w-2 h-2 sm:w-2.5 sm:h-2.5 shrink-0" /> +24% Q2
                      </div>
                    </div>

                    <div className="bg-[#F8FAFC] p-2 sm:p-2.5 rounded-xl border border-[#E2E8F0]">
                      <div className="flex items-center justify-between text-[#64748B]">
                        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-tight">Active</span>
                        <Layers className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#00B2FF]" />
                      </div>
                      <div className="text-xs sm:text-base font-extrabold text-[#0F172A] mt-0.5 truncate">42 Deals</div>
                      <div className="text-[8px] sm:text-[10px] text-[#0B5FFF] font-semibold whitespace-nowrap">12 High Value</div>
                    </div>

                    <div className="bg-[#F8FAFC] p-2 sm:p-2.5 rounded-xl border border-[#E2E8F0]">
                      <div className="flex items-center justify-between text-[#64748B]">
                        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-tight">Win Rate</span>
                        <Users className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#16A34A]" />
                      </div>
                      <div className="text-xs sm:text-base font-extrabold text-[#0F172A] mt-0.5 truncate">68.2%</div>
                      <div className="text-[8px] sm:text-[10px] text-[#16A34A] font-semibold whitespace-nowrap">+5.1% MoM</div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {/* TAB 1: Deals Pipeline (Kanban) */}
                      {activeTab === 'pipeline' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A] gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="truncate font-bold text-[#0F172A]">Deals Pipeline</span>
                          <span className="text-[9px] bg-[#E6F0FF] text-[#0B5FFF] px-1.5 py-0.5 rounded font-bold shrink-0">
                            Q3 Enterprise
                          </span>
                        </div>
                        <span className="text-[10px] text-[#0B5FFF] flex items-center gap-1 hover:underline cursor-pointer shrink-0">
                          Full Kanban <ArrowUpRight className="w-2.5 h-2.5" />
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {filteredDeals.length > 0 ? (
                          filteredDeals.map((deal) => (
                            <div
                              key={deal.id}
                              className="flex items-center justify-between p-2 rounded-lg border border-[#E2E8F0] hover:border-[#0B5FFF]/40 hover:bg-[#F3F8FF]/50 transition-all text-xs bg-white"
                            >
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <img
                                  src={deal.avatar}
                                  alt={deal.contact}
                                  className="w-6 h-6 rounded-full object-cover border border-[#E2E8F0] shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="font-bold text-[#0F172A] truncate text-xs flex items-center gap-1">
                                    <span className="truncate">{deal.company}</span>
                                    {deal.daysIdle === 0 && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" title="Active today" />
                                    )}
                                  </div>
                                  <div className="text-[10px] text-[#64748B] truncate">
                                    {deal.contact} • {deal.tag}
                                  </div>
                                </div>
                              </div>

                              <div className="text-right shrink-0 ml-2">
                                <div className="font-extrabold text-[#0F172A] text-xs">{deal.value}</div>
                                <span
                                  className={`inline-block text-[9px] px-1.5 py-0.5 rounded font-semibold whitespace-nowrap ${
                                    deal.stage === 'Won'
                                      ? 'bg-[#DCFCE7] text-[#16A34A]'
                                      : deal.stage === 'Negotiation'
                                      ? 'bg-[#E6F0FF] text-[#0B5FFF]'
                                      : 'bg-[#FEF3C7] text-[#D97706]'
                                  }`}
                                >
                                  {deal.stage} ({deal.probability}%)
                                </span>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-center text-xs text-[#64748B] bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]">
                            No deals matching "{searchQuery}"
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: Leads & Scoring Table */}
                  {activeTab === 'leads' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                        <span className="flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5 text-[#EF4444]" />
                          <span>AI Inbound Leads & Intent Score</span>
                        </span>
                        <span className="text-[10px] text-[#16A34A] font-bold">Auto-Enriched</span>
                      </div>

                      <div className="space-y-1.5">
                        {filteredLeads.length > 0 ? (
                          filteredLeads.map((lead) => (
                            <div
                              key={lead.id}
                              className="p-2 rounded-lg border border-[#E2E8F0] bg-white text-xs flex items-center justify-between hover:border-[#0B5FFF]/30 transition-all"
                            >
                              <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full bg-[#E6F0FF] text-[#0B5FFF] font-bold flex items-center justify-center text-[10px]">
                                  {lead.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                  <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                                    <span>{lead.name}</span>
                                    <span className="text-[10px] font-semibold text-[#64748B]">
                                      ({lead.company})
                                    </span>
                                  </div>
                                  <div className="text-[10px] text-[#64748B]">
                                    {lead.title} • Rep: {lead.assignedTo}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#FEF3C7] text-[#D97706]">
                                  <Flame className="w-3 h-3 text-[#EF4444]" /> {lead.score}
                                </span>
                                <div className="text-right">
                                  <span className="font-bold text-[#0F172A] text-xs block">
                                    {lead.dealSize}
                                  </span>
                                  <span className="text-[9px] text-[#16A34A] font-semibold">
                                    {lead.status}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-center text-xs text-[#64748B] bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]">
                            No leads matching "{searchQuery}"
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: Built-in VoIP Softphone Dialer */}
                  {activeTab === 'dialer' && (
                    <div className="space-y-3 bg-[#F8FAFC] p-3 rounded-xl border border-[#E2E8F0]">
                      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] animate-pulse"></span>
                          <span className="text-xs font-bold text-[#0F172A]">Active Call Connected</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-[#0B5FFF] font-mono font-bold">
                          <Clock className="w-3 h-3" /> {callDuration}
                        </div>
                      </div>

                      <div className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-[#E2E8F0]">
                        <div className="flex items-center gap-2.5">
                          <img
                            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
                            alt="Harrison Brooks"
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <div className="text-xs font-bold text-[#0F172A]">Harrison Brooks (CCO)</div>
                            <div className="text-[10px] text-[#64748B]">Starlight Financial • +1 (415) 892-0192</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] bg-[#DCFCE7] text-[#16A34A] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                            <Mic className="w-3 h-3" /> Recording On
                          </span>
                          <button
                            onClick={() => setCallDuration('02:46')}
                            className="bg-[#EF4444] text-white p-1 rounded-md hover:bg-[#DC2626]"
                            title="End Call"
                          >
                            <PhoneOff className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Live Call Audio Waveform Simulation */}
                      <div className="bg-white p-2 rounded-lg border border-[#E2E8F0] space-y-1">
                        <div className="text-[10px] text-[#64748B] flex justify-between">
                          <span>AI Real-time Transcription</span>
                          <span className="text-[#0B5FFF] font-semibold">98% Clarity</span>
                        </div>
                        <p className="text-[11px] text-[#0F172A] italic bg-[#F3F8FF] p-1.5 rounded">
                          "...yes, we need 50 seats deployed before Q4. Can you send over the custom quote with the SSO add-on?"
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-1 text-[10px]">
                        <span className="text-[#64748B]">Disposition:</span>
                        <span className="bg-[#E6F0FF] text-[#0B5FFF] font-bold px-2 py-0.5 rounded cursor-pointer">
                          Demo Booked
                        </span>
                        <span className="bg-[#F1F5F9] text-[#475569] font-medium px-2 py-0.5 rounded cursor-pointer">
                          Follow-up Required
                        </span>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: Rep Quota Leaderboard & Forecast */}
                  {activeTab === 'leaderboard' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                        <span>Monthly Sales Rep Quota Leaderboard</span>
                        <span className="text-[10px] text-[#0B5FFF] font-bold">114% Team Quota</span>
                      </div>

                      <div className="space-y-1.5">
                        {REP_LEADERBOARD.map((rep) => (
                          <div
                            key={rep.rank}
                            className="p-2 rounded-lg border border-[#E2E8F0] bg-white text-xs flex items-center justify-between"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-4 text-[10px] font-extrabold text-[#64748B]">
                                #{rep.rank}
                              </span>
                              <img
                                src={rep.avatar}
                                alt={rep.name}
                                className="w-6 h-6 rounded-full object-cover"
                              />
                              <span className="font-bold text-[#0F172A] truncate">{rep.name}</span>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="w-20 bg-[#E2E8F0] h-1.5 rounded-full overflow-hidden hidden sm:block">
                                <div
                                  className="bg-[#0B5FFF] h-full rounded-full"
                                  style={{ width: `${Math.min(rep.quotaAttained, 100)}%` }}
                                />
                              </div>
                              <span className="text-[11px] font-extrabold text-[#16A34A] bg-[#DCFCE7] px-1.5 py-0.5 rounded">
                                {rep.quotaAttained}%
                              </span>
                              <span className="font-bold text-[#0F172A] text-xs">
                                {rep.closedRevenue}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Floating badge pill overlay for visual depth - cleanly responsive */}
            <div className="hidden sm:flex absolute -bottom-4 left-4 bg-white/95 backdrop-blur-md rounded-xl p-3 border border-[#E2E8F0] shadow-soft-lg items-center gap-3 animate-bounce [animation-duration:4s]">
              <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] flex items-center justify-center text-[#16A34A] shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0F172A]">Deal Closed: +$48,500</p>
                <p className="text-[11px] text-[#64748B]">Apex Global Enterprise Plan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
