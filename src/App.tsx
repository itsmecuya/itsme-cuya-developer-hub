/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { MotionConfig } from 'motion/react';
import { MainLayout } from './layouts/MainLayout';
import { ReleaseDataProvider } from './lib/releases';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { CommandCenterPage } from './pages/CommandCenterPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { SecurityPage } from './pages/SecurityPage';
import { UpdatesPage } from './pages/UpdatesPage';

function HubRoutes() {
  const { route } = useRouter();

  switch (route.page) {
    case 'home':
      return <HomePage />;
    case 'command-center':
      return <CommandCenterPage />;
    case 'analytics':
      return <AnalyticsPage />;
    case 'security':
      return <SecurityPage />;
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
