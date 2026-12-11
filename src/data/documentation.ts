import type { DocSection, DocSectionKey, ProductDocumentation } from '../types/hub';
import { products } from './products';

export const DOC_SECTION_ORDER: { key: DocSectionKey; label: string }[] = [
  { key: 'getting-started', label: 'Getting Started' },
  { key: 'installation', label: 'Installation' },
  { key: 'setup-guide', label: 'Setup Guide' },
  { key: 'user-guide', label: 'User Guide' },
  { key: 'features', label: 'Features' },
  { key: 'faq', label: 'FAQ' },
  { key: 'troubleshooting', label: 'Troubleshooting' },
  { key: 'release-notes', label: 'Release Notes' },
];

/**
 * Product-specific documentation overrides.
 * Add complete section arrays for any productId here without touching UI components.
 */
const productSpecificDocs: Record<string, Partial<Record<DocSectionKey, Partial<DocSection>>>> = {};

function buildDefaultSections(productId: string, productName: string, isReleased: boolean): DocSection[] {
  const overrides = productSpecificDocs[productId] ?? {};

  const defaults: DocSection[] = [
    {
      key: 'getting-started',
      title: 'Getting Started',
      summary: `Orientation and official release status for ${productName}.`,
      content: isReleased
        ? [
            `${productName} is an official Released Android application in the ITSME CUYA Developer Hub.`,
            'Before installing, confirm your Android device meets the minimum OS and architecture requirements published in the Download Center once binary metadata is attached.',
          ]
        : [
            `${productName} is currently in active development.`,
            'No public APK build or end-user quickstart is available yet. Official onboarding documentation will be published here prior to release.',
          ],
      isPendingProductDetails: true,
    },
    {
      key: 'installation',
      title: 'Installation',
      summary: 'Standard Android APK installation and package source verification procedure.',
      content: isReleased
        ? [
            '1. Obtain the official APK exclusively from the ITSME CUYA Download Center or the linked official GitHub Releases source once published.',
            '2. Verify the version tag, version code, and SHA-256 checksum (when provided) before proceeding.',
            '3. On Android, open the downloaded .apk file and allow "Install unknown apps" permission only for the browser or file manager initiating the verified install.',
            '4. Revoke the unknown-apps permission once installation completes.',
          ]
        : [
            `${productName} does not have an installable public release package yet.`,
            'Installation instructions specific to this application will be published alongside its first official release.',
          ],
      isPendingProductDetails: !isReleased,
    },
    {
      key: 'setup-guide',
      title: 'Setup Guide',
      summary: `Initial configuration and permissions guidance for ${productName}.`,
      content: [
        `Product-specific onboarding and configuration instructions for ${productName} will be published here once release setup details are finalized.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'user-guide',
      title: 'User Guide',
      summary: `Core workflows and daily usage instructions for ${productName}.`,
      content: [
        `Detailed workflow documentation for ${productName} is being prepared and will be added here without speculative feature descriptions.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'features',
      title: 'Features',
      summary: `Verified capabilities and functional overview for ${productName}.`,
      content: [
        `Verified feature documentation for ${productName} will appear here once finalized specifications are published by the developer.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'faq',
      title: 'FAQ',
      summary: `Frequently asked questions regarding ${productName}.`,
      content: [
        'Q: Where should I download official builds?',
        'A: Only download builds linked directly through the ITSME CUYA Download Center or its verified GitHub Releases source.',
        `Q: Are In-Development builds available for ${productName}?`,
        isReleased
          ? 'A: This product is marked Released; check the Download Center for official package availability.'
          : 'A: No. Products marked In Development do not distribute public APK packages until officially released.',
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'troubleshooting',
      title: 'Troubleshooting',
      summary: 'Common Android package installation diagnostics and recovery steps.',
      content: [
        'App Not Installed / Package Conflicts: Uninstall any older incompatible debug or mismatched-signature build before installing an official signed APK.',
        'Insufficient Storage: Ensure adequate free internal storage is available on the target Android device.',
        `Additional diagnostics tailored to ${productName} will be added as official builds roll out.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'release-notes',
      title: 'Release Notes',
      summary: `Official versions and change summaries for ${productName}.`,
      content: [
        `Release notes for ${productName} synchronize directly with the Download Center and Changelog once release builds are published.`,
      ],
      isPendingProductDetails: true,
    },
  ];

  return defaults.map((section) => {
    const custom = overrides[section.key];
    return custom ? { ...section, ...custom } : section;
  });
}

export const documentationByProduct: ProductDocumentation[] = products.map((product) => ({
  productId: product.id,
  productName: product.name,
  lastReviewed: product.updatedAt,
  sections: buildDefaultSections(product.id, product.name, product.status === 'released'),
}));
