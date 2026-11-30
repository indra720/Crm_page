import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { CRM_MODULES } from '../../data/mockData';
import { useModals } from '../../context/ModalContext';
import {
  UserPlus,
  Kanban,
  Users,
  PhoneCall,
  Workflow,
  FileText,
  TrendingUp,
  Boxes,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const CRMModules: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState(CRM_MODULES[0].id);
  const activeModule = CRM_MODULES.find((m) => m.id === activeModuleId) || CRM_MODULES[0];
  const { openTrialModal } = useModals();

  const getModuleIcon = (iconName: string, isSelected: boolean) => {
    const colorClass = isSelected ? 'text-white' : 'text-[#0B5FFF]';
    switch (iconName) {
      case 'UserPlus': return <UserPlus className={`w-5 h-5 ${colorClass}`} />;
      case 'Kanban': return <Kanban className={`w-5 h-5 ${colorClass}`} />;
      case 'Users': return <Users className={`w-5 h-5 ${colorClass}`} />;
      case 'PhoneCall': return <PhoneCall className={`w-5 h-5 ${colorClass}`} />;
      case 'Workflow': return <Workflow className={`w-5 h-5 ${colorClass}`} />;
      case 'FileText': return <FileText className={`w-5 h-5 ${colorClass}`} />;
      case 'TrendingUp': return <TrendingUp className={`w-5 h-5 ${colorClass}`} />;
      case 'Boxes': return <Boxes className={`w-5 h-5 ${colorClass}`} />;
      default: return <Sparkles className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  return (
    <section id="modules" className="py-20 bg-white border-t border-[#E2E8F0]">
      {/* Full width container with clean balanced padding */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="THE COMPLETE CRM SUITE"
          title="Everything Your Sales Team Needs,"
          highlight="Unified in One Platform"
          description="From capturing inbound web leads and automated VoIP calling to closing enterprise deals and predictive revenue forecasting — explore the full suite of Nexus CRM."
        />

        {/* 8 Module Navigation Pills Row / Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {CRM_MODULES.map((mod) => {
            const isSelected = activeModuleId === mod.id;

            return (
              <button
                key={mod.id}
                onClick={() => setActiveModuleId(mod.id)}
                className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all duration-200 group active:scale-[0.96] ${
                  isSelected
                    ? 'bg-[#0B5FFF] text-white border-[#0B5FFF] shadow-soft-md scale-[1.02]'
                    : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:bg-[#E6F0FF] hover:border-[#0B5FFF]/40'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 transition-colors ${
                    isSelected ? 'bg-white/20' : 'bg-[#E6F0FF] group-hover:bg-[#0B5FFF] group-hover:text-white'
                  }`}
                >
                  {getModuleIcon(mod.icon, isSelected)}
                </div>
                <span className="text-xs font-bold leading-snug line-clamp-2">
                  {mod.title.split('&')[0]}
                </span>
                <span className={`text-[10px] mt-1 ${isSelected ? 'text-white/80' : 'text-[#64748B]'}`}>
                  {mod.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Module Detailed View */}
        <div className="mt-8">
          <Card className="p-6 sm:p-10 lg:p-12 border border-[#E2E8F0] bg-gradient-to-br from-white via-[#F8FAFC] to-[#F3F8FF] shadow-soft-lg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Details & Key Features (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E6F0FF] text-[#0B5FFF] border border-[#0B5FFF]/20 mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    {activeModule.category}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                    {activeModule.title}
                  </h3>
                  <p className="text-base font-semibold text-[#0B5FFF] mt-1">
                    {activeModule.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                  {activeModule.description}
                </p>

                {/* Checklist of sub-features */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A] block">
                    Core Operational Capabilities:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeModule.keyFeatures.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-[#0F172A]">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Button
                    variant="navy"
                    size="md"
                    iconRight={<ArrowRight className="w-4 h-4" />}
                    onClick={() => openTrialModal('Professional')}
                  >
                    Try {activeModule.title.split('&')[0]} in Free Trial
                  </Button>
                  <span className="text-xs text-[#64748B]">
                    Included in all plans • No add-on fees
                  </span>
                </div>
              </div>

              {/* Right Column: Key Impact Metric Card (5 cols) */}
              <div className="lg:col-span-5 bg-white p-5 sm:p-8 rounded-2xl border border-[#E2E8F0] shadow-soft-sm space-y-5 text-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-2xl bg-[#E6F0FF] flex items-center justify-center text-[#0B5FFF]">
                  {getModuleIcon(activeModule.icon, false)}
                </div>

                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B5FFF] tracking-tight leading-tight whitespace-nowrap">
                    {activeModule.metrics.value}
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">
                    {activeModule.metrics.label}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] text-xs text-[#64748B] space-y-3">
                  <p className="leading-relaxed">
                    Designed to eliminate 3-5 separate disconnected SaaS subscriptions by bringing your entire revenue stack into Nexus CRM.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-[#0A1F6B]">
                    <span className="bg-[#F3F8FF] px-2.5 py-1 rounded-lg border border-[#E2E8F0] whitespace-nowrap">✓ Real-time Sync</span>
                    <span className="bg-[#F3F8FF] px-2.5 py-1 rounded-lg border border-[#E2E8F0] whitespace-nowrap">✓ Zero Code Setup</span>
                    <span className="bg-[#F3F8FF] px-2.5 py-1 rounded-lg border border-[#E2E8F0] whitespace-nowrap">✓ Mobile Ready</span>
                  </div>
                </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Card>
        </div>
      </div>
    </section>
  );
};
