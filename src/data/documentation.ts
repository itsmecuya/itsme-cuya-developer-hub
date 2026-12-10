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
      summary: `Baseline orientation and release availability for ${productName}.`,
      content: isReleased
        ? [
            `${productName} is listed as a Released application in the ITSME CUYA Developer Hub.`,
            'Before installing or configuring the application, confirm your Android device meets the minimum OS and architecture requirements published in the Download Center once package metadata is attached.',
          ]
        : [
            `${productName} is currently classified as In Development.`,
            'No public APK build or end-user quickstart is available yet. Documentation sections below serve as the structured template that will be populated prior to public release.',
          ],
      isPendingProductDetails: true,
    },
    {
      key: 'installation',
      title: 'Installation',
      summary: 'Standard Android APK installation and package source verification procedure.',
      content: isReleased
        ? [
            '1. Obtain the official APK exclusively from the ITSME CUYA Download Center or the linked official GitHub Releases page once published.',
            '2. Verify the version tag, version code, and SHA-256 checksum (when provided) before proceeding.',
            '3. On Android, open the downloaded .apk file and allow "Install unknown apps" permission only for the browser or file manager initiating the verified install.',
            '4. Disable the unknown-apps permission again after installation completes.',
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
        `Product-specific onboarding and configuration steps for ${productName} have not been published yet.`,
        'Update src/data/documentation.ts to add step-by-step setup documentation for this product.',
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'user-guide',
      title: 'User Guide',
      summary: `Core workflows and daily usage instructions for ${productName}.`,
      content: [
        `Detailed user workflows for ${productName} are pending author input in the documentation registry.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'features',
      title: 'Features',
      summary: `Documented capabilities and behavior for ${productName}.`,
      content: [
        `Verified feature documentation for ${productName} will appear here once feature specifications are added to the centralized catalog and documentation files.`,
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
        'App Not Installed / Package Conflicts: Ensure any older incompatible debug or mismatched signature build is uninstalled before installing an official signed APK.',
        'Insufficient Storage: Confirm adequate free internal storage is available on the target Android device.',
        `Product-specific diagnostics for ${productName} can be appended in src/data/documentation.ts.`,
      ],
      isPendingProductDetails: true,
    },
    {
      key: 'release-notes',
      title: 'Release Notes',
      summary: `Summary of official versions and change records for ${productName}.`,
      content: [
        `Release notes for ${productName} synchronize with the Download Center and Changelog once version tags and release notes are recorded.`,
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
