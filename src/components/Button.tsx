import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'outline-light';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#C29A60] text-[#29201B] hover:bg-[#D4B27D] border border-[#C29A60] font-semibold',
  secondary:
    'bg-transparent text-[#302923] border border-[#302923]/30 hover:border-[#C29A60] hover:text-[#29201B] font-medium',
  dark:
    'bg-[#29201B] text-[#F8F4EC] hover:bg-[#34483A] border border-[#29201B] hover:border-[#34483A] font-medium',
  'outline-light':
    'bg-[#29201B]/25 backdrop-blur-xs text-[#F8F4EC] border border-[#F8F4EC]/50 hover:border-[#C29A60] hover:text-[#D4B27D] font-medium',
};

export const EditorialButton: React.FC<ButtonProps> = ({
  variant = 'primary',
  className = '',
  children,
  ...props
}) => {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[46px] text-xs sm:text-sm tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C29A60] cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
