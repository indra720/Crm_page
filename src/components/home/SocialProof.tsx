import React from 'react';
import { TRUSTED_COMPANIES } from '../../data/mockData';
import { Shield, Zap, Cloud, Box, Globe, Feather } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'zap': return <Zap className="w-4 h-4 text-[#0B5FFF]" />;
      case 'cloud': return <Cloud className="w-4 h-4 text-[#0B5FFF]" />;
      case 'box': return <Box className="w-4 h-4 text-[#0B5FFF]" />;
      case 'shield': return <Shield className="w-4 h-4 text-[#0B5FFF]" />;
      case 'globe': return <Globe className="w-4 h-4 text-[#0B5FFF]" />;
      case 'feather': return <Feather className="w-4 h-4 text-[#0B5FFF]" />;
      default: return <Zap className="w-4 h-4 text-[#0B5FFF]" />;
    }
  };

  return (
    <section className="py-12 bg-white border-y border-[#E2E8F0]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="text-center space-y-6">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#64748B]">
            Helping teams build stronger customer relationships
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-center">
            {TRUSTED_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="flex items-center justify-center gap-2.5 px-3 py-2 rounded-xl text-[#0F172A] font-bold text-sm tracking-tight opacity-75 hover:opacity-100 transition-all duration-200 hover:bg-[#F3F8FF] border border-transparent hover:border-[#E2E8F0] cursor-default group"
              >
                <div className="p-1 rounded-lg bg-[#E6F0FF] group-hover:scale-110 transition-transform">
                  {getIcon(company.icon)}
                </div>
                <span>{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
