import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { FEATURES } from '../../data/mockData';
import {
  Kanban,
  Users,
  Sparkles,
  TrendingUp,
  MessageSquare,
  BarChart3,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export const Features: React.FC = () => {
  const getFeatureIcon = (icon: string) => {
    switch (icon) {
      case 'Kanban': return <Kanban className="w-5 h-5 text-[#0B5FFF]" />;
      case 'Users': return <Users className="w-5 h-5 text-[#0B5FFF]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#0B5FFF]" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-[#0B5FFF]" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-[#0B5FFF]" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 text-[#0B5FFF]" />;
      default: return <Sparkles className="w-5 h-5 text-[#0B5FFF]" />;
    }
  };

  return (
    <section id="features" className="py-20 bg-[#F3F8FF] relative">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          badge="POWERFUL CAPABILITIES"
          title="Everything You Need to Scale"
          highlight="Your Sales Pipeline"
          description="Nexus CRM replaces fragmented spreadsheets, clunky software, and lost notes with a unified operating system built for modern sales teams."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURES.map((feature) => (
            <Card
              key={feature.id}
              hoverEffect
              className="p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden"
            >
              {feature.highlight && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#0B5FFF]/10 to-transparent rounded-bl-full pointer-events-none" />
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#E6F0FF] flex items-center justify-center group-hover:bg-[#0B5FFF] group-hover:text-white transition-all duration-300">
                    <span className="group-hover:text-white transition-colors">
                      {getFeatureIcon(feature.icon)}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B5FFF] bg-[#E6F0FF] px-2.5 py-1 rounded-full border border-[#0B5FFF]/20">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0F172A] tracking-tight group-hover:text-[#0B5FFF] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-sm text-[#64748B] leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0B5FFF]">
                <span className="flex items-center gap-1.5 text-[#16A34A]">
                  <CheckCircle className="w-3.5 h-3.5" /> Ready out-of-the-box
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('tour');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 hover:underline cursor-pointer focus:outline-none"
                >
                  Explore in Tour <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
