import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = false,
}) => {
  return (
    <div
      className={`bg-white rounded-2xl border border-[#E2E8F0] shadow-soft-sm transition-all duration-300 ${
        hoverEffect ? 'hover:shadow-soft-lg hover:-translate-y-1 hover:border-[#0B5FFF]/30' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
