import { useState } from 'react';
import { developerProfile } from '../data/developer';

interface BrandMarkProps {
  /** Compact for top bar wordmark; inline for hero studio strip; showcase for About profile */
  variant?: 'compact' | 'inline' | 'showcase';
}

export function BrandMark({ variant = 'compact' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoUrl = developerProfile.brandLogoSlot.assetUrl;
  const hasRealLogo = Boolean(logoUrl) && !imgFailed;

  if (variant === 'compact') {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
        {hasRealLogo ? (
          <img
            src={logoUrl!}
            alt={`${developerProfile.brandName} logo`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-6 w-6 object-contain"
          />
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center border border-[#8B5CF6]/50 bg-[#13141C] text-[11px] font-mono font-semibold tracking-tight text-[#F5F5F7]"
          >
            IC
          </span>
        )}
        <span className="font-display text-sm font-bold tracking-[0.06em] text-[#F5F5F7]">
          {developerProfile.brandName}
        </span>
      </span>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-4">
        {hasRealLogo ? (
          <img
            src={logoUrl!}
            alt={`${developerProfile.brandName} official mark`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-11 w-11 shrink-0 object-contain"
          />
        ) : (
          <div
            aria-label="ITSME CUYA official logo slot"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-dashed border-[#8B5CF6]/55 bg-[#13141C]"
          >
            <svg
              viewBox="0 0 64 64"
              className="h-6 w-6 text-[#8B5CF6]"
              fill="none"
              aria-hidden="true"
            >
              <rect x="6" y="6" width="52" height="52" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
              <path d="M22 20V44M42 20H30C27.7909 20 26 21.7909 26 24V40C26 42.2091 27.7909 44 30 44H42" stroke="#F5F5F7" strokeWidth="2.2" />
            </svg>
          </div>
        )}

        <div className="min-w-0">
          <p className="text-xs font-medium text-[#F5F5F7]">
            {developerProfile.brandName} Official Identity
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#71717A] break-words">
            {hasRealLogo
              ? `${developerProfile.name} · ${developerProfile.username}`
              : `Logo slot: ${developerProfile.brandLogoSlot.recommendedPath}`}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between gap-4 border border-[#1F212D] bg-[#13141C] p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F212D] pb-3">
        <span className="text-xs font-medium text-[#A1A1AA]">Brand Identity Slot</span>
        <span className="font-mono text-[11px] text-[#71717A]">
          {hasRealLogo ? 'Active Asset' : 'Awaiting Official SVG / PNG'}
        </span>
      </div>

      <div className="flex items-center gap-5 py-1">
        {hasRealLogo ? (
          <img
            src={logoUrl!}
            alt={`${developerProfile.brandName} official mark`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-16 w-16 object-contain"
          />
        ) : (
          <div
            aria-label="ITSME CUYA official logo slot"
            className="relative flex h-16 w-16 shrink-0 items-center justify-center border border-dashed border-[#8B5CF6]/60 bg-[#0B0B10]"
          >
            <svg
              viewBox="0 0 64 64"
              className="h-10 w-10 text-[#8B5CF6]"
              fill="none"
              aria-hidden="true"
            >
              <rect x="6" y="6" width="52" height="52" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
              <path d="M22 20V44M42 20H30C27.7909 20 26 21.7909 26 24V40C26 42.2091 27.7909 44 30 44H42" stroke="#F5F5F7" strokeWidth="2" />
            </svg>
          </div>
        )}

        <div className="min-w-0">
          <p className="font-display text-lg font-bold tracking-[0.05em] text-[#F5F5F7]">
            {developerProfile.brandName}
          </p>
          <p className="mt-0.5 text-sm text-[#A1A1AA]">
            {developerProfile.name} · <span className="font-mono text-[#F5F5F7]">{developerProfile.username}</span>
          </p>
        </div>
      </div>

      {!hasRealLogo && (
        <p className="border-t border-[#1F212D] pt-3 font-mono text-[11px] text-[#71717A] break-words">
          Slot: {developerProfile.brandLogoSlot.recommendedPath}
        </p>
      )}
    </div>
  );
}
