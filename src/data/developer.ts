import type { DeveloperProfile } from '../types/hub';

/**
 * Centralized Developer & Brand Identity configuration for ITSME CUYA.
 * Replace null URLs with verified links when ready to publish.
 */
export const developerProfile: DeveloperProfile = {
  brandName: 'ITSME CUYA',
  hubSubtitle: 'Official Developer Hub — Apps, Products & Digital Projects.',
  name: 'SURYA ALFARIZKY',
  username: '@itsme.cuya',
  role: 'Independent Software & Android Developer',
  location: 'Bandar Lampung,Indonesia',
  bio: 'Independent software developer building focused Android applications, utility tools, and structured digital products under the ITSME CUYA studio identity.',
  interests: [
    'Android Application Architecture',
    'Lightweight Utility & Productivity Tools',
    'Clean Mobile Interface Engineering',
    'Reliable Release Distribution & Documentation',
  ],
  techStack: [
    {
      group: 'Mobile & Android',
      items: ['Android SDK', 'Kotlin', 'Jetpack Components', 'APK Release Packaging'],
    },
    {
      group: 'Web & Hub Engineering',
      items: ['TypeScript', 'React', 'Vite', 'Tailwind CSS'],
    },
    {
      group: 'Workflow & Distribution',
      items: ['Git & GitHub', 'GitHub Releases', 'Semantic Versioning', 'Vercel Deployment'],
    },
  ],
  philosophy: [
    {
      title: 'Clarity Before Complexity',
      detail: 'Every product starts with a clear operational purpose, avoiding bloated interfaces and unnecessary background overhead.',
    },
    {
      title: 'Transparent Release Status',
      detail: 'Released builds and active work-in-progress projects are separated strictly so users always know what is ready to install.',
    },
    {
      title: 'Verifiable Distribution',
      detail: 'Official Android packages are distributed exclusively with explicit version metadata, release notes, and source verification.',
    },
  ],
  brandLogoSlot: {
    // Drop official ITSME CUYA SVG/PNG logo in public/assets/branding/itsme-cuya-logo.svg and set assetUrl here.
    assetUrl: 'https://cdn.zass.in/vDM7o2e489.svg',
    recommendedPath: 'public/assets/branding/itsme-cuya-logo.svg',
  },
  contactEmail: 'kontakcuya@gmail.com',
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handleOrDisplay: '@itsme.cuya',
      url: 'https://github.com/itsmecuya',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handleOrDisplay: '@itsme.cuya',
      url: 'https://instagram.com/itsme.cuya',
    },
    {
      id: 'Whatsapp',
      label: 'Whatsapp',
      handleOrDisplay: '628172300004',
      url: 'https://api.whatsapp.com/send/?phone=628172300004&text&type=phone_number&app_absent=0',
    },
  ],
};
