import React from 'react';
import { Badge } from './Badge';

interface SectionHeaderProps {
  badge?: string;
  badgeIcon?: React.ReactNode;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  badgeIcon,
  title,
  highlight,
  description,
  centered = true,
  className = '',
}) => {
  return (
    <div
      className={`max-w-3xl ${centered ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      {badge && (
        <div className="mb-4">
          <Badge icon={badgeIcon}>{badge}</Badge>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
        {title}{' '}
        {highlight && (
          <span className="text-[#0B5FFF] relative inline-block">
            {highlight}
            <span className="absolute left-0 right-0 -bottom-1 h-1 bg-[#00B2FF]/30 rounded-full"></span>
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
};
