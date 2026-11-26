import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { TESTIMONIALS } from '../../data/mockData';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-[#F3F8FF] border-t border-[#E2E8F0]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="CUSTOMER SUCCESS STORIES"
          title="Loved by High-Growth Teams"
          highlight="Worldwide"
          description="Read how modern sales teams and growing founders replaced legacy CRM complexity with Nexus CRM to double pipeline execution."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <Card
              key={item.id}
              hoverEffect
              className="p-8 flex flex-col justify-between bg-white relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#E6F0FF] fill-[#E6F0FF]" />
                </div>

                <p className="text-sm text-[#0F172A] leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-11 h-11 rounded-full object-cover border border-[#E2E8F0]"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      {item.author}
                    </h4>
                    <p className="text-xs text-[#64748B]">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>

                <div className="mt-3 inline-block text-[11px] font-bold text-[#0B5FFF] bg-[#E6F0FF] px-2.5 py-0.5 rounded-full border border-[#0B5FFF]/20">
                  {item.stats}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
