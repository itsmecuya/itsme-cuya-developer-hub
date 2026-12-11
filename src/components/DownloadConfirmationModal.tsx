import { useEffect, useRef, useState } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { Product } from '../types/hub';
import { canDownloadProduct, extractHostname } from '../utils/catalog';

interface DownloadConfirmationModalProps {
  product: Product | null;
  onClose: () => void;
}

export function DownloadConfirmationModal({
  product,
  onClose,
}: DownloadConfirmationModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [confirmedSource, setConfirmedSource] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && canDownloadProduct(product)) {
      setConfirmedSource(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product || !canDownloadProduct(product)) {
    return null;
  }

  const host = extractHostname(product.downloadUrl) ?? 'Verified external release host';

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="download-confirm-title"
      className="m-auto w-full max-w-lg border border-[#272937] bg-[#13141C] p-0 text-[#F5F5F7] backdrop:bg-black/75"
    >
      <div className="flex items-center justify-between border-b border-[#1F212D] px-6 py-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
          <h2 id="download-confirm-title" className="text-base font-semibold text-[#F5F5F7]">
            Confirm Release & Source Verification
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close download verification dialog"
          className="inline-flex h-8 w-8 items-center justify-center text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-4 px-6 py-5 text-sm">
        <p className="text-[#A1A1AA]">
          Verify the package metadata and release source below before downloading the Android APK package.
        </p>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border border-[#1F212D] bg-[#0B0B10] p-4 text-xs">
          <div>
            <dt className="text-[#71717A]">Application</dt>
            <dd className="mt-0.5 font-medium text-[#F5F5F7]">{product.name}</dd>
          </div>
          <div>
            <dt className="text-[#71717A]">Version</dt>
            <dd className="mt-0.5 font-mono tabular-nums text-[#F5F5F7]">
              {product.version ?? 'Not specified'}
              {product.versionCode ? ` (Code ${product.versionCode})` : ''}
            </dd>
          </div>
          <div>
            <dt className="text-[#71717A]">APK Size</dt>
            <dd className="mt-0.5 font-mono tabular-nums text-[#F5F5F7]">
              {product.apkSize ?? 'Not specified'}
            </dd>
          </div>
          <div>
            <dt className="text-[#71717A]">Architecture</dt>
            <dd className="mt-0.5 font-mono text-[#F5F5F7]">
              {product.architectures?.length
                ? product.architectures.join(', ')
                : (product.architecture ?? 'Universal / Not specified')}
            </dd>
          </div>
          {product.minAndroidVersion && (
            <div className="col-span-2">
              <dt className="text-[#71717A]">Minimum Android</dt>
              <dd className="mt-0.5 font-mono text-[#F5F5F7]">{product.minAndroidVersion}</dd>
            </div>
          )}
          <div className="col-span-2">
            <dt className="text-[#71717A]">Verified Source Host</dt>
            <dd className="mt-0.5 font-mono text-[#C4B5FD] break-all">{host}</dd>
          </div>
          {product.signingCertificateFingerprint && (
            <div className="col-span-2">
              <dt className="text-[#71717A]">Signing Certificate (SHA-256)</dt>
              <dd className="mt-0.5 font-mono text-[11px] text-[#A1A1AA] break-all">
                {product.signingCertificateFingerprint}
              </dd>
            </div>
          )}
          {product.sha256Checksum && (
            <div className="col-span-2">
              <dt className="text-[#71717A]">SHA-256 Checksum</dt>
              <dd className="mt-0.5 font-mono text-[11px] text-[#A1A1AA] break-all">
                {product.sha256Checksum}
              </dd>
              {product.checksumUrl && (
                <a
                  href={product.checksumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD] hover:underline"
                >
                  <span>Official .sha256 checksum file</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </dl>

        <label className="flex cursor-pointer items-start gap-3 text-xs text-[#A1A1AA]">
          <input
            type="checkbox"
            checked={confirmedSource}
            onChange={(e) => setConfirmedSource(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#8B5CF6]"
          />
          <span>
            I have verified the version details and official source host above for {product.name}.
          </span>
        </label>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-[#1F212D] px-6 py-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
        >
          Cancel
        </button>
        {confirmedSource ? (
          <a
            href={product.downloadUrl!}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center gap-2 bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7C3AED] whitespace-nowrap shrink-0"
          >
            <span>Proceed to APK Download</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 bg-[#1F212D] px-4 py-2 text-xs font-medium text-[#71717A] whitespace-nowrap shrink-0"
          >
            <span>Proceed to APK Download</span>
          </button>
        )}
      </div>
    </dialog>
  );
}
