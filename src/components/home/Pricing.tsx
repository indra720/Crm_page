import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { PRICING_PLANS } from '../../data/mockData';
import { useModals } from '../../context/ModalContext';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const { openTrialModal, openDemoModal } = useModals();

  return (
    <section id="pricing" className="py-20 bg-white border-t border-[#E2E8F0]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="TRANSPARENT PRICING"
          title="Simple Plans for Teams of"
          highlight="Every Size"
          description="No hidden fees. No complicated multi-tier user taxes. Choose the plan that fits your current stage and scale up anytime."
        />

        {/* Monthly / Annual Segmented Toggle (100% Mobile Optimized) */}
        <div className="mt-8 flex justify-center">
          <div className="bg-[#E6F0FF] p-1.5 rounded-2xl border border-[#0B5FFF]/20 inline-flex items-center gap-1 shadow-soft-sm relative">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`relative px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-200 whitespace-nowrap active:scale-[0.97] ${
                !isAnnual ? 'text-[#0F172A]' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {!isAnnual && (
                <motion.div
                  layoutId="pricing-active-toggle"
                  className="absolute inset-0 bg-white rounded-xl shadow-soft-sm"
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                />
              )}
              <span className="relative z-10">Monthly Billing</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`relative px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap active:scale-[0.97] ${
                isAnnual ? 'text-white' : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              {isAnnual && (
                <motion.div
                  layoutId="pricing-active-toggle"
                  className="absolute inset-0 bg-[#0B5FFF] rounded-xl shadow-soft-sm"
                  transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                />
              )}
              <span className="relative z-10">Annual Billing</span>
              <span
                className={`relative z-10 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full whitespace-nowrap transition-colors ${
                  isAnnual ? 'bg-white text-[#0B5FFF]' : 'bg-[#DCFCE7] text-[#16A34A]'
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = isAnnual ? plan.priceAnnual : plan.priceMonthly;

            return (
              <Card
                key={plan.id}
                className={`p-8 flex flex-col justify-between relative transition-all duration-300 ${
                  plan.isPopular
                    ? 'border-2 border-[#0B5FFF] shadow-soft-xl ring-4 ring-[#0B5FFF]/10 scale-100 md:-translate-y-2'
                    : 'border border-[#E2E8F0] shadow-soft-sm hover:shadow-soft-md'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 bg-[#0B5FFF] text-white text-xs font-extrabold uppercase px-3 py-1 rounded-full shadow-sm">
                      <Sparkles className="w-3 h-3" /> {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-extrabold text-[#0F172A]">
                      {plan.name}
                    </h3>
                  </div>

                  <p className="text-xs text-[#64748B] mt-2 min-h-[36px]">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 pb-6 border-b border-[#E2E8F0]">
                    <div className="flex items-baseline gap-1">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={price}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className="text-4xl font-extrabold text-[#0F172A] tracking-tight inline-block"
                        >
                          ${price}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-xs font-semibold text-[#64748B]">
                        / user / month
                      </span>
                    </div>
                    <span className="text-[11px] text-[#94A3B8] block mt-1">
                      {isAnnual ? 'Billed annually' : 'Billed month-to-month'}
                    </span>
                  </div>

                  {/* Feature List */}
                  <div className="mt-6 space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                      Everything included:
                    </span>
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F172A]">
                        <div className="w-4 h-4 rounded-full bg-[#E6F0FF] text-[#0B5FFF] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 mt-6">
                  <Button
                    variant={plan.isPopular ? 'primary' : 'outline'}
                    size="md"
                    className="w-full justify-center"
                    iconRight={<ArrowRight className="w-4 h-4" />}
                    onClick={() => {
                      if (plan.id === 'enterprise') {
                        openDemoModal();
                      } else {
                        openTrialModal(plan.name);
                      }
                    }}
                  >
                    {plan.ctaText}
                  </Button>
                  <p className="text-[11px] text-[#94A3B8] text-center mt-2.5">
                    14-day trial • No credit card required
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Enterprise Callout Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#F3F8FF] border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="text-lg font-bold text-[#0F172A]">
              Need custom volume pricing or specialized data residency?
            </h4>
            <p className="text-sm text-[#64748B] mt-1">
              We provide dedicated single-tenant clusters, HIPAA agreements, and enterprise SLA contracts.
            </p>
          </div>
          <Button
            variant="navy"
            size="md"
            className="shrink-0"
            onClick={openDemoModal}
          >
            Talk to Enterprise Sales
          </Button>
        </div>
      </div>
    </section>
  );
};
