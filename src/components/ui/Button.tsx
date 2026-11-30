import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'navy' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 ease-snappy focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none select-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5 h-8',
    md: 'text-sm px-5 py-2.5 gap-2 h-11',
    lg: 'text-base px-6 py-3.5 gap-2.5 h-12',
  };

  const variantStyles = {
    primary: 'bg-[#0B5FFF] text-white hover:bg-[#0952DC] focus:ring-[#0B5FFF] shadow-sm hover:shadow-glow-primary',
    navy: 'bg-[#0A1F6B] text-white hover:bg-[#142E8C] focus:ring-[#0A1F6B] shadow-sm',
    outline: 'border border-[#E2E8F0] text-[#0F172A] bg-white hover:bg-[#F3F8FF] hover:border-[#CBD5E1] focus:ring-[#0B5FFF]',
    ghost: 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#E6F0FF]/50 focus:ring-[#0B5FFF]',
    white: 'bg-white text-[#0A1F6B] hover:bg-[#F3F8FF] border border-[#E2E8F0] shadow-soft-sm focus:ring-[#0A1F6B]',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
};
