/* eslint-disable react-refresh/only-export-components */
import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-inverse' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

/**
 * Enterprise Button Component
 * - Supports multiple variants and sizes
 * - Built-in loading state with spinner
 * - Icon support (left/right)
 * - Accessible focus ring and disabled states
 */
export function buttonVariants({ variant = 'primary', size = 'md', fullWidth, className }: Partial<ButtonProps> = {}) {
  const baseStyles: ClassValue =
    'inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

  const variants: Record<NonNullable<ButtonProps['variant']>, ClassValue> = {
    primary:
      // orange-600 (not 500): white text on orange-500 is ~2.8:1 and fails WCAG AA for button text.
      'bg-orange-600 text-white hover:bg-[#A33D14] focus-visible:ring-orange-600 shadow-sm',
    secondary:
      'bg-navy-800 text-white hover:bg-navy-700 focus-visible:ring-navy-800 shadow-sm',
    outline:
      'border border-gray-300 bg-transparent hover:bg-gray-100 focus-visible:ring-gray-400 text-gray-900',
    // For navy backgrounds, next to a primary button.
    'outline-inverse':
      'border border-white/70 bg-transparent text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-navy-950',
    ghost: 'hover:bg-gray-100 hover:text-gray-900 text-gray-600 focus-visible:ring-gray-400',
    danger: 'bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500 shadow-sm',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, ClassValue> = {
    sm: 'h-9 px-4 text-xs',
    md: 'h-11 px-5',
    // Long CTA labels wrap on phones; body clips overflow, so nowrap cut them off at 320px.
    lg: 'h-12 px-6 max-sm:h-auto! max-sm:min-h-12 max-sm:py-3 max-sm:whitespace-normal!',
    icon: 'h-11 w-11',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return clsx(baseStyles, variants[variant as NonNullable<ButtonProps['variant']>], sizes[size as NonNullable<ButtonProps['size']>], widthClass, className);
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth,
      disabled,
      children,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled ?? isLoading}
        className={buttonVariants({ variant, size, fullWidth, className })}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </button>
    );
  },
);

Button.displayName = 'Button';
