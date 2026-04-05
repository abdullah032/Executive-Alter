import React from 'react';
import { TrendingUp, CheckCircle2, CalendarDays, AlertCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  icon: React.ElementType;
  variant: 'error' | 'primary' | 'tertiary';
}

export const StatCard = ({ label, value, trend, icon: Icon, variant }: StatCardProps) => {
  const variants = {
    error: {
      bg: "bg-error-container/30",
      text: "text-error",
      iconBg: "bg-error-container",
      border: "bg-error",
    },
    primary: {
      bg: "bg-secondary-container/30",
      text: "text-primary",
      iconBg: "bg-secondary-container",
      border: "bg-primary",
    },
    tertiary: {
      bg: "bg-tertiary-fixed/30",
      text: "text-tertiary-container",
      iconBg: "bg-tertiary-fixed",
      border: "bg-tertiary-container",
    }
  };

  const style = variants[variant];

  return (
    <div className="bg-surface-container-lowest p-6 rounded-xl relative overflow-hidden group hover:shadow-md transition-all duration-300">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <span className={cn("text-[10px] font-bold uppercase tracking-widest opacity-80", style.text)}>
            {label}
          </span>
          <h3 className="text-3xl font-headline font-bold text-on-surface">{value}</h3>
        </div>
        <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", style.iconBg, style.text)}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-xs text-on-surface-variant font-medium">
          {variant === 'error' ? <TrendingUp className="w-3 h-3 mr-1" /> : <CheckCircle2 className="w-3 h-3 mr-1" />}
          <span>{trend}</span>
        </div>
      )}
      <div className={cn("absolute bottom-0 left-0 w-full h-1 opacity-20", style.border)}></div>
    </div>
  );
};
