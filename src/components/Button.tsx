import { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
type Size = 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

const base =
  'inline-flex items-center justify-center gap-2 font-semibold tracking-wide rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-italcam-blue disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<Variant, string> = {
  primary:
    'bg-italcam-blue text-white hover:bg-italcam-blue-dark shadow-soft hover:shadow-lg hover:-translate-y-0.5',
  secondary:
    'bg-white text-italcam-blue hover:bg-italcam-cream border border-italcam-blue/15 shadow-card hover:-translate-y-0.5',
  outline:
    'bg-transparent text-white border-2 border-white/70 hover:bg-white hover:text-italcam-blue',
  ghost: 'bg-transparent text-italcam-blue hover:bg-italcam-blue/5',
};

const sizes: Record<Size, string> = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export function Button({
  variant = 'primary',
  size = 'lg',
  icon,
  iconPosition = 'right',
  fullWidth = false,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...rest}
    >
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </button>
  );
}
