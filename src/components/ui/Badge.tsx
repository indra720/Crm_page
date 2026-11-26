import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'blue' | 'navy' | 'success' | 'warning';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  icon,
  variant = 'blue',
  className = '',
}) => {
  const variantStyles = {
    blue: 'bg-[#E6F0FF] text-[#0B5FFF] border-[#0B5FFF]/20',
    navy: 'bg-[#0A1F6B]/10 text-[#0A1F6B] border-[#0A1F6B]/20',
    success: 'bg-[#DCFCE7] text-[#16A34A] border-[#16A34A]/20',
    warning: 'bg-[#FEF3C7] text-[#D97706] border-[#D97706]/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider border ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
