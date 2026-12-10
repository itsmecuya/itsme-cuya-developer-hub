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
            className="inline-flex h-6 w-6 items-center justify-center border border-[#8B5CF6]/45 bg-[#13141C] text-[10px] font-mono font-semibold tracking-tight text-[#F5F5F7] studio-surface-bevel"
          >
            IC
          </span>
        )}
        <span className="font-display text-sm font-bold tracking-[0.07em] text-[#F5F5F7]">
          {developerProfile.brandName}
        </span>
      </span>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="flex min-w-0 items-center gap-3.5">
        {hasRealLogo ? (
          <img
            src={logoUrl!}
            alt={`${developerProfile.brandName} official mark`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-10 w-10 shrink-0 object-contain"
          />
        ) : (
          <div
            aria-label="ITSME CUYA official logo slot"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-dashed border-[#8B5CF6]/45 bg-[#11121A]"
          >
            <svg
              viewBox="0 0 64 64"
              className="h-5 w-5 text-[#8B5CF6]"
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
            {developerProfile.brandName} Identity Mark
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#71717A] truncate">
            {hasRealLogo
              ? `${developerProfile.name} · ${developerProfile.username}`
              : developerProfile.brandLogoSlot.recommendedPath}
          </p>
        </div>
      </div>
    );
  }

  /* Unboxed architectural identity plate for About monograph */
  return (
    <div className="flex flex-col justify-between gap-6 border-t border-b border-[#1F212D] py-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
          Studio Identity Mark
        </span>
        <span className="font-mono text-[11px] text-[#A1A1AA]">
          {hasRealLogo ? 'Active Asset' : 'Awaiting Official SVG / PNG'}
        </span>
      </div>

      <div className="flex items-center gap-5">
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
            className="relative flex h-16 w-16 shrink-0 items-center justify-center border border-dashed border-[#8B5CF6]/50 bg-[#11121A]"
          >
            <svg
              viewBox="0 0 64 64"
              className="h-9 w-9 text-[#8B5CF6]"
              fill="none"
              aria-hidden="true"
            >
              <rect x="6" y="6" width="52" height="52" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
              <path d="M22 20V44M42 20H30C27.7909 20 26 21.7909 26 24V40C26 42.2091 27.7909 44 30 44H42" stroke="#F5F5F7" strokeWidth="2" />
            </svg>
          </div>
        )}

        <div className="min-w-0">
          <p className="font-display text-xl font-bold tracking-[0.06em] text-[#F5F5F7]">
            {developerProfile.brandName}
          </p>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            {developerProfile.name}{' '}
            <span className="mx-1.5 text-[#71717A]" aria-hidden="true">·</span>
            <span className="font-mono text-xs text-[#C4B5FD]">{developerProfile.username}</span>
          </p>
        </div>
      </div>

      {!hasRealLogo && (
        <p className="font-mono text-[11px] text-[#71717A] break-words">
          Drop asset at: <span className="text-[#A1A1AA]">{developerProfile.brandLogoSlot.recommendedPath}</span>
        </p>
      )}
    </div>
  );
}
