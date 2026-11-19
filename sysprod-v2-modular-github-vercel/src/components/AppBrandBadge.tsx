import React from 'react';
import { Layers } from 'lucide-react';

interface AppBrandBadgeProps {
  className?: string;
  glow?: 'normal' | 'strong';
}

export function AppBrandBadge({ className = 'w-11 h-11', glow = 'normal' }: AppBrandBadgeProps) {
  const glowClass =
    glow === 'strong'
      ? 'shadow-[0_0_26px_rgba(0,114,206,0.75)]'
      : 'shadow-[0_0_14px_rgba(0,114,206,0.55)]';

  return (
    <div
      className={`${className} rounded-2xl bg-gradient-to-br from-[#0072CE] via-[#0059A8] to-[#0B2545] border border-blue-400/40 flex items-center justify-center text-white select-none shrink-0 ${glowClass}`}
    >
      <Layers className="w-[56%] h-[56%] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
    </div>
  );
}
