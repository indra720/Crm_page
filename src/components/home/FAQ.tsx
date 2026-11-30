import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { FAQS } from '../../data/mockData';
import { useModals } from '../../context/ModalContext';
import { ChevronDown } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openChatWidget } = useModals();

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white border-t border-[#E2E8F0]">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        <SectionHeader
          badge="QUESTIONS & ANSWERS"
          title="Frequently Asked Questions"
          highlight="About Nexus"
          description="Everything you need to know about migrating your pipeline data, team onboarding, enterprise security, and our 14-day full access trial."
        />

        <div className="mt-12 space-y-4 sm:space-y-5">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-2 border-[#0B5FFF] shadow-soft-md ring-4 ring-[#0B5FFF]/10'
                    : 'bg-white border border-[#E2E8F0] shadow-soft-sm hover:border-[#0B5FFF]/40 hover:shadow-soft-md'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 sm:px-8 text-left flex items-center justify-between gap-4 focus:outline-none transition-colors group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-base sm:text-lg font-bold transition-colors ${
                      isOpen ? 'text-[#0B5FFF]' : 'text-[#0F172A] group-hover:text-[#0B5FFF]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-[#0B5FFF] text-white rotate-180 shadow-sm'
                        : 'bg-[#F1F5F9] text-[#64748B] group-hover:bg-[#E6F0FF] group-hover:text-[#0B5FFF]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-6 text-sm sm:text-base text-[#64748B] leading-relaxed border-t border-[#E2E8F0]/70 bg-[#F8FAFC]/50">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Contact Support Link */}
        <div className="mt-10 text-center text-xs sm:text-sm text-[#64748B]">
          Have a question not listed here?{' '}
          <button
            type="button"
            onClick={openChatWidget}
            className="text-[#0B5FFF] font-bold hover:underline inline-flex items-center gap-1 focus:outline-none"
          >
            Chat with our sales engineers
          </button>
        </div>
      </div>
    </section>
  );
};
