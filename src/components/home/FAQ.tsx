import React, { useState } from 'react';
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
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeader
          badge="QUESTIONS & ANSWERS"
          title="Frequently Asked Questions"
          highlight="About Nexus"
          description="Everything you need to know about migrating your pipeline data, team onboarding, enterprise security, and our 14-day full access trial."
        />

        <div className="mt-12 space-y-4">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="border border-[#E2E8F0] rounded-2xl overflow-hidden transition-colors bg-white hover:border-[#0B5FFF]/40"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 focus:outline-none focus:bg-[#F3F8FF]/50"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#E6F0FF] text-[#0B5FFF] rotate-180'
                        : 'bg-[#F3F8FF] text-[#64748B]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-[#E2E8F0]/60 bg-[#F8FAFC]">
                    {item.answer}
                  </div>
                )}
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
