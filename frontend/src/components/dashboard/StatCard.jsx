import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendType = 'up', // 'up' | 'down' | 'neutral'
  badgeColor = 'blue', // 'blue' | 'emerald' | 'indigo' | 'amber' | 'purple' | 'rose'
  onClick
}) {
  const colorStyles = {
    blue: {
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      border: 'border-blue-200/80',
      ring: 'group-hover:border-blue-400',
    },
    emerald: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-600',
      border: 'border-emerald-200/80',
      ring: 'group-hover:border-emerald-400',
    },
    indigo: {
      bg: 'bg-indigo-50',
      text: 'text-indigo-600',
      border: 'border-indigo-200/80',
      ring: 'group-hover:border-indigo-400',
    },
    amber: {
      bg: 'bg-amber-50',
      text: 'text-amber-600',
      border: 'border-amber-200/80',
      ring: 'group-hover:border-amber-400',
    },
    purple: {
      bg: 'bg-purple-50',
      text: 'text-purple-600',
      border: 'border-purple-200/80',
      ring: 'group-hover:border-purple-400',
    },
    rose: {
      bg: 'bg-rose-50',
      text: 'text-rose-600',
      border: 'border-rose-200/80',
      ring: 'group-hover:border-rose-400',
    },
  };

  const currentStyle = colorStyles[badgeColor] || colorStyles.blue;

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-subtle hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between group ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider line-clamp-1">
            {title}
          </span>

          {Icon && (
            <div
              className={`p-2 rounded-xl ${currentStyle.bg} ${currentStyle.text} border ${currentStyle.border} flex-shrink-0 transition-transform duration-200 group-hover:scale-105`}
            >
              <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </div>
          )}
        </div>

        <div className="text-xl sm:text-2xl lg:text-2xl font-extrabold text-slate-900 tracking-tight mt-1.5 sm:mt-2">
          {value}
        </div>
      </div>

      {(subtitle || trend) && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-1 text-[11px]">
          {subtitle && (
            <span className="text-slate-500 font-medium truncate max-w-[140px] sm:max-w-none">
              {subtitle}
            </span>
          )}
          {trend && (
            <span
              className={`inline-flex items-center gap-0.5 font-bold px-1.5 py-0.5 rounded-md text-[10px] ${
                trendType === 'up'
                  ? 'text-emerald-700 bg-emerald-50 border border-emerald-200/80'
                  : trendType === 'down'
                  ? 'text-rose-700 bg-rose-50 border border-rose-200/80'
                  : 'text-slate-700 bg-slate-100 border border-slate-200'
              }`}
            >
              {trendType === 'up' && <ArrowUpRight className="w-3 h-3" />}
              {trendType === 'down' && <ArrowDownRight className="w-3 h-3" />}
              {trendType === 'neutral' && <Minus className="w-3 h-3" />}
              <span>{trend}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
