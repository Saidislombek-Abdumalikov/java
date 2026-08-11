import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

// 1. Button Component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';
  
  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-emerald-600 hover:bg-emerald-500 text-white focus:ring-emerald-500 shadow-sm shadow-emerald-900/30 active:scale-[0.98]',
    secondary: 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700/60 focus:ring-slate-500',
    accent: 'bg-indigo-600 hover:bg-indigo-500 text-white focus:ring-indigo-500 shadow-sm shadow-indigo-900/30 active:scale-[0.98]',
    outline: 'border border-slate-700 bg-transparent hover:bg-slate-800/80 text-slate-300 focus:ring-slate-500',
    ghost: 'bg-transparent hover:bg-slate-800 text-slate-400 hover:text-slate-200 focus:ring-slate-500',
    danger: 'bg-rose-600 hover:bg-rose-500 text-white focus:ring-rose-500 shadow-sm shadow-rose-900/30',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};

// 2. Card Component
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered' | 'glass';
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  hoverEffect = false,
  className,
  ...props
}) => {
  const base = 'rounded-xl p-5 transition-all';
  const variants = {
    default: 'bg-slate-900/90 border border-slate-800/80 text-slate-200',
    bordered: 'bg-slate-950 border border-slate-800 text-slate-200',
    glass: 'bg-slate-900/60 backdrop-blur-md border border-slate-800/60 text-slate-200 shadow-lg shadow-black/40',
  };
  const hover = hoverEffect ? 'hover:border-slate-700 hover:translate-y-[-2px] hover:shadow-xl hover:shadow-indigo-950/20' : '';

  return (
    <div className={cn(base, variants[variant], hover, className)} {...props}>
      {children}
    </div>
  );
};

// 3. Badge Component
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'amber' | 'indigo' | 'rose' | 'slate' | 'cyan';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  size = 'sm',
  icon,
  className,
}) => {
  const sizes = {
    sm: 'text-xs px-2.5 py-0.5 font-medium',
    md: 'text-sm px-3 py-1 font-medium',
  };

  const variants = {
    emerald: 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/50',
    amber: 'bg-amber-950/80 text-amber-300 border border-amber-800/50',
    indigo: 'bg-indigo-950/80 text-indigo-300 border border-indigo-800/50',
    rose: 'bg-rose-950/80 text-rose-300 border border-rose-800/50',
    slate: 'bg-slate-800/90 text-slate-300 border border-slate-700/60',
    cyan: 'bg-cyan-950/80 text-cyan-300 border border-cyan-800/50',
  };

  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border', sizes[size], variants[variant], className)}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};

// 4. Progress Bar Component
interface ProgressBarProps {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  showPercent?: boolean;
  color?: 'emerald' | 'indigo' | 'amber';
  height?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showPercent = false,
  color = 'emerald',
  height = 'md',
  className,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const colors = {
    emerald: 'bg-gradient-to-r from-emerald-600 to-teal-400',
    indigo: 'bg-gradient-to-r from-indigo-600 to-cyan-400',
    amber: 'bg-gradient-to-r from-amber-600 to-orange-400',
  };

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center text-xs font-medium text-slate-400">
          {label && <span>{label}</span>}
          {showPercent && <span>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className={cn('w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/40', heights[height])}>
        <div
          className={cn('rounded-full transition-all duration-500 ease-out h-full', colors[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

// 5. Tabs Component
interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: 'pills' | 'underline';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'pills',
  className,
}) => {
  return (
    <div className={cn('flex items-center gap-1 border-b border-slate-800/80 pb-px', className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        
        if (variant === 'underline') {
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-all cursor-pointer',
                isActive
                  ? 'border-emerald-500 text-emerald-400 bg-emerald-950/20'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
              )}
            >
              {tab.icon && <span>{tab.icon}</span>}
              {tab.label}
              {tab.badge !== undefined && (
                <span className="ml-1 text-xs px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer',
              isActive
                ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            )}
          >
            {tab.icon && <span>{tab.icon}</span>}
            {tab.label}
            {tab.badge !== undefined && (
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-700 text-slate-200">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

// 6. Modal / Dialog Component
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-xl w-full max-w-lg shadow-2xl shadow-black overflow-hidden flex flex-col max-h-[85vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 text-xl font-bold cursor-pointer p-1"
          >
            &times;
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 text-slate-300 text-sm">
          {children}
        </div>
        {footer && (
          <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

// 7. StatusDot Component
export const StatusDot: React.FC<{ status: 'success' | 'warning' | 'error' | 'idle' | 'running' }> = ({ status }) => {
  const styles = {
    success: 'bg-emerald-500 shadow-emerald-500/50',
    warning: 'bg-amber-500 shadow-amber-500/50',
    error: 'bg-rose-500 shadow-rose-500/50',
    idle: 'bg-slate-500 shadow-slate-500/50',
    running: 'bg-cyan-400 animate-ping shadow-cyan-400/50',
  };

  return (
    <span className="relative flex h-2.5 w-2.5 items-center justify-center">
      <span className={cn('absolute inline-flex h-full w-full rounded-full opacity-75 shadow-sm', styles[status])} />
    </span>
  );
};

// 8. EmptyState Component
export const EmptyState: React.FC<{
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 rounded-xl bg-slate-950/40 border border-dashed border-slate-800 my-4">
      {icon && <div className="p-3 bg-slate-900 rounded-full text-slate-400 mb-3 border border-slate-800">{icon}</div>}
      <h4 className="text-base font-semibold text-slate-200">{title}</h4>
      <p className="text-xs text-slate-400 max-w-sm mt-1 mb-4">{description}</p>
      {action}
    </div>
  );
};
