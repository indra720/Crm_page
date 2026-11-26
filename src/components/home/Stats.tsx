import React from 'react';
import { STATS } from '../../data/mockData';

export const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-[#0A1F6B] text-white relative overflow-hidden">
      {/* Background radial blue glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0B5FFF]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#00B2FF]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {STATS.map((stat, index) => (
            <div key={index} className="text-center lg:text-left space-y-1">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white flex items-center justify-center lg:justify-start gap-1">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base font-bold text-[#00B2FF]">
                {stat.label}
              </div>
              <p className="text-xs text-[#94A3B8]">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
