import React from 'react';
import { DeliveryFormat, LearningFormat, LessonType } from '../../types';
import { PlayCircle, BookOpen, Headphones, Wrench, Sparkles, Award } from 'lucide-react';

interface FormatBadgeProps {
  format: DeliveryFormat;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FormatBadge: React.FC<FormatBadgeProps> = ({ format, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 tracking-wider font-semibold',
    md: 'text-xs px-2.5 py-1 tracking-wider font-semibold',
    lg: 'text-sm px-3.5 py-1.5 tracking-wider font-bold'
  }[size];

  switch (format) {
    case 'reading':
      return (
        <span
          id={`format-badge-reading-${Math.random().toString(36).substr(2, 4)}`}
          className={`inline-flex items-center gap-1.5 rounded-md border border-amber-200/90 bg-amber-50 text-amber-900 font-bold ${sizeClasses} ${className}`}
        >
          <BookOpen className="h-3 w-3 text-amber-700 shrink-0" />
          READING FORMAT
        </span>
      );
    case 'online':
    case 'in-person':
    case 'hybrid':
    default:
      return (
        <span
          id={`format-badge-reading-${Math.random().toString(36).substr(2, 4)}`}
          className={`inline-flex items-center gap-1.5 rounded-md border border-amber-200/90 bg-amber-50 text-amber-900 font-bold ${sizeClasses} ${className}`}
        >
          <BookOpen className="h-3 w-3 text-amber-700 shrink-0" />
          READING FORMAT
        </span>
      );
  }
};

interface LearningFormatBadgeProps {
  format: LearningFormat | LessonType;
  size?: 'sm' | 'md';
  showIcon?: boolean;
  className?: string;
}

export const LearningFormatBadge: React.FC<LearningFormatBadgeProps> = ({
  format,
  size = 'sm',
  showIcon = true,
  className = ''
}) => {
  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  switch (format) {
    case 'video':
      return (
        <span className={`inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 text-sky-800 font-semibold ${sizeClass} ${className}`}>
          {showIcon && <PlayCircle className="h-3 w-3 text-sky-700" />}
          Video
        </span>
      );
    case 'reading':
      return (
        <span className={`inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 text-amber-800 font-semibold ${sizeClass} ${className}`}>
          {showIcon && <BookOpen className="h-3 w-3 text-amber-700" />}
          Reading
        </span>
      );
    case 'audio':
      return (
        <span className={`inline-flex items-center gap-1 rounded-md border border-violet-200 bg-violet-50 text-violet-800 font-semibold ${sizeClass} ${className}`}>
          {showIcon && <Headphones className="h-3 w-3 text-violet-700" />}
          Audio
        </span>
      );
    case 'exercise':
      return (
        <span className={`inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-800 font-semibold ${sizeClass} ${className}`}>
          {showIcon && <Wrench className="h-3 w-3 text-emerald-700" />}
          Exercise
        </span>
      );
    case 'interactive':
      return (
        <span className={`inline-flex items-center gap-1 rounded-md border border-teal-200 bg-teal-50 text-teal-800 font-semibold ${sizeClass} ${className}`}>
          {showIcon && <Sparkles className="h-3 w-3 text-teal-700" />}
          Interactive
        </span>
      );
    case 'quiz':
      return (
        <span className={`inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 text-rose-800 font-semibold ${sizeClass} ${className}`}>
          {showIcon && <Award className="h-3 w-3 text-rose-700" />}
          Quiz
        </span>
      );
    default:
      return null;
  }
};

export const formatCurrency = (amount?: number | null): string => {
  if (amount === undefined || amount === null || isNaN(Number(amount))) {
    return 'R 0';
  }
  return `R ${Number(amount).toLocaleString('en-ZA')}`;
};


