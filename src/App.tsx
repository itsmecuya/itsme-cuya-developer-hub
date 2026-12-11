/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageSkeleton } from './components/PageSkeleton';
import { MainLayout } from './layouts/MainLayout';
import { ReleaseDataProvider } from './lib/releases';
import { RouterProvider, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const AnalyticsPage = lazy(() =>
  import('./pages/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage }))
);
const ChangelogPage = lazy(() =>
  import('./pages/ChangelogPage').then((m) => ({ default: m.ChangelogPage }))
);
const CommandCenterPage = lazy(() =>
  import('./pages/CommandCenterPage').then((m) => ({ default: m.CommandCenterPage }))
);
const DocumentationPage = lazy(() =>
  import('./pages/DocumentationPage').then((m) => ({ default: m.DocumentationPage }))
);
const DownloadsPage = lazy(() =>
  import('./pages/DownloadsPage').then((m) => ({ default: m.DownloadsPage }))
);
const IntegrationsPage = lazy(() =>
  import('./pages/IntegrationsPage').then((m) => ({ default: m.IntegrationsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const OnboardingPage = lazy(() =>
  import('./pages/OnboardingPage').then((m) => ({ default: m.OnboardingPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const SecurityPage = lazy(() =>
  import('./pages/SecurityPage').then((m) => ({ default: m.SecurityPage }))
);
const SupportPage = lazy(() =>
  import('./pages/SupportPage').then((m) => ({ default: m.SupportPage }))
);
const UpdatesPage = lazy(() =>
  import('./pages/UpdatesPage').then((m) => ({ default: m.UpdatesPage }))
);

function HubRoutes() {
  const { route } = useRouter();

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage />;
      case 'command-center':
        return <CommandCenterPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'integrations':
        return <IntegrationsPage />;
      case 'onboarding':
        return <OnboardingPage />;
      case 'security':
        return <SecurityPage />;
      case 'support':
        return <SupportPage />;
      case 'products':
        return <ProductsPage />;
      case 'product-detail':
        return <ProductDetailPage slug={route.slug} />;
      case 'downloads':
        return <DownloadsPage requestedSlug={route.requestedSlug} />;
      case 'changelog':
        return <ChangelogPage />;
      case 'docs':
        return <DocumentationPage initialProductId={route.productId} />;
      case 'updates':
        return <UpdatesPage />;
      case 'about':
        return <AboutPage />;
      case 'not-found':
        return <NotFoundPage path={route.path} />;
    }
  };

  return (
    <ErrorBoundary key={route.page}>
      <Suspense fallback={<PageSkeleton />}>{renderPage()}</Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ReleaseDataProvider>
        <RouterProvider>
          <MainLayout>
            <HubRoutes />
          </MainLayout>
        </RouterProvider>
      </ReleaseDataProvider>
    </MotionConfig>
  );
}
