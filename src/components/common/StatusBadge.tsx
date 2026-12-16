import React from 'react';
import { CheckCircle2, Clock, AlertTriangle, XCircle, Info } from 'lucide-react';
import type { StatusTone } from '../../types';

interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  showIcon?: boolean;
  className?: string;
}

const toneMap: Record<StatusTone, { bg: string; text: string; border: string; Icon: React.FC<{ className?: string }> }> = {
  success: {
    bg: 'bg-[#EDF4EF]',
    text: 'text-[#2C634B]',
    border: 'border-[#C5DEC9]',
    Icon: CheckCircle2,
  },
  warning: {
    bg: 'bg-[#FAF3E6]',
    text: 'text-[#8F682B]',
    border: 'border-[#EBD6B3]',
    Icon: Clock,
  },
  danger: {
    bg: 'bg-[#FBEEED]',
    text: 'text-[#994642]',
    border: 'border-[#ECC8C6]',
    Icon: XCircle,
  },
  info: {
    bg: 'bg-[#EEF3F6]',
    text: 'text-[#48687A]',
    border: 'border-[#CBD8E0]',
    Icon: Info,
  },
  neutral: {
    bg: 'bg-[#F0F3F1]',
    text: 'text-[#54635D]',
    border: 'border-[#DCE3DF]',
    Icon: AlertTriangle,
  },
};

export function inferStatusTone(status: string): StatusTone {
  const s = status.toLowerCase();
  if (
    s.includes('approved') ||
    s.includes('completed') ||
    s.includes('effective') ||
    s.includes('released') ||
    s.includes('available') ||
    s.includes('closed') ||
    s.includes('verified') ||
    s.includes('within') ||
    s.includes('active')
  ) {
    return 'success';
  }
  if (
    s.includes('pending') ||
    s.includes('review') ||
    s.includes('progress') ||
    s.includes('awaiting') ||
    s.includes('quarantine') ||
    s.includes('scheduled') ||
    s.includes('upcoming') ||
    s.includes('maintenance') ||
    s.includes('medium') ||
    s.includes('retest')
  ) {
    return 'warning';
  }
  if (
    s.includes('fail') ||
    s.includes('reject') ||
    s.includes('critical') ||
    s.includes('overdue') ||
    s.includes('obsolete') ||
    s.includes('high') ||
    s.includes('calibration due')
  ) {
    return 'danger';
  }
  if (s.includes('draft') || s.includes('initiated') || s.includes('received') || s.includes('in use')) {
    return 'info';
  }
  return 'neutral';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone,
  showIcon = true,
  className = '',
}) => {
  const resolvedTone = tone ?? inferStatusTone(label);
  const style = toneMap[resolvedTone];
  const Icon = style.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border whitespace-nowrap ${style.bg} ${style.text} ${style.border} ${className}`}
    >
      {showIcon && <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
};
