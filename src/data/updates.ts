import type { UpdatePost } from '../types/hub';

/**
 * CENTRALIZED NEWS & UPDATES DATA
 * ------------------------------------------------------------
 * Publish official announcements, development updates, release notices,
 * maintenance notices, and important information here.
 */
export const updatePosts: UpdatePost[] = [
  {
    id: 'hub-architecture-baseline',
    title: 'ITSME CUYA Developer Hub — Initial Directory & Distribution Structure',
    category: 'Important Information',
    publishedAt: null,
    summary:
      'Centralized directory established for ITSME CUYA Android products, release verification, documentation, and changelog tracking.',
    body: [
      'The ITSME CUYA Developer Hub serves as the central home for software products developed by Surya Alfarizky (@itsme.cuya).',
      'Released applications (CUYARA Core, CUYARA Lite) and active in-development projects (CUYAX, CUYARA Pro, Dompet Detective, OURSPACE, Other Android Projects) are separated strictly by status.',
      'Direct APK links, GitHub Release URLs, screenshots, and release notes are only activated once verified release metadata is added to the central catalog.',
    ],
    isBaselineNotice: true,
  },
];
