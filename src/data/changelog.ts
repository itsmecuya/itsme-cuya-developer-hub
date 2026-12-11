import type { ChangelogEntry } from '../types/hub';

/**
 * CENTRALIZED CHANGELOG DATA (VERIFIED BASELINE + LIVE GITHUB RELEASE SYNC)
 * ------------------------------------------------------------
 * Baseline entries mirror the published GitHub Releases for CUYARA Core and
 * CUYARA Lite. When newer GitHub Releases are fetched at runtime, dynamic
 * changelog records merge cleanly at the top of the release ledger.
 */
export const changelogEntries: ChangelogEntry[] = [
  {
    id: 'cuyara-core-1.0.0',
    productId: 'cuyara-core',
    version: '1.0.0',
    date: '2026-12-10',
    summary:
      'CUYARA Core v1.0.0 — First public release featuring Android Dashboard, QR/Pairing WhatsApp automation, multi-account runtime, Plugin Registry, and Business Center foundation.',
    changes: {
      Added: [
        'Modern Android interface with real-time Dashboard.',
        'WhatsApp automation with QR Code and Pairing Code authentication.',
        'Multi-account isolated session architecture.',
        'Integrated Node.js runtime on Android (ARM64).',
        'Plugin Registry and API integration foundation.',
        'All-in-One Business Center foundation with inventory, POS, and printer setup.',
      ],
      Changed: [
        'More accurate Dashboard and live connection status telemetry.',
      ],
      Fixed: [
        'Improved runtime stability and automatic background reconnection recovery.',
        'Fixed first-pairing Plugin Registry timeout handling.',
        'Improved request cancellation, retry, and deduplication behavior.',
        'Improved session persistence and Stop Bot handling.',
      ],
    },
  },
  {
    id: 'cuyara-lite-1.1.0',
    productId: 'cuyara-lite',
    version: '1.1.0',
    date: '2026-12-09',
    summary:
      'CUYARA Lite v1.1.0 (Build 7) — Stable standalone release expanding WhatsApp group protection, 34 automation controls, Group Intelligence diagnostics, multi-account isolation, and personal/QRIS tools.',
    changes: {
      Added: [
        'Group Protection: expanded group moderation and safeguard controls.',
        'Group Automation: 34 centralized features unified in one configuration workspace.',
        'Group Intelligence: diagnostics, audit, recovery, and expanded status dashboard.',
        'Multi-Account: per-account session and configuration isolation.',
        'Personal Tools: Scheduler, Reminder, To-Do, Vault, and Forwarder utilities.',
        'QRIS Tools: local static and dynamic QRIS generation support.',
      ],
      Changed: [
        'Runtime Recovery: stronger automatic runtime and connection recovery.',
        'Direct upgrade path from v1.0.0 Build 5 or v1.1.0-rc.1 Build 6 preserving local data.',
      ],
    },
  },
];
