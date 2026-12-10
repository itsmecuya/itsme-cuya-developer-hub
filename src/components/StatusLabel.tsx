import { CheckCircle2, Clock } from 'lucide-react';
import type { ProductStatus } from '../types/hub';
import { formatStatusText } from '../utils/catalog';

interface StatusLabelProps {
  status: ProductStatus;
}

/**
 * Unboxed editorial status indicator combining explicit icon + text label
 * (no pill capsules, no hue-only signaling, no decorative pulsing dots).
 */
export function StatusLabel({ status }: StatusLabelProps) {
  const isReleased = status === 'released';
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
        isReleased ? 'text-[#C4B5FD]' : 'text-[#A1A1AA]'
      }`}
    >
      {isReleased ? (
        <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
      ) : (
        <Clock className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
      )}
      <span>{formatStatusText(status)}</span>
    </span>
  );
}
