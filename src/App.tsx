/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { MotionConfig, motion } from 'motion/react';
import { MainLayout } from './layouts/MainLayout';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { UpdatesPage } from './pages/UpdatesPage';

function HubRoutes() {
  const { route, pathname } = useRouter();

  let pageNode;
  switch (route.page) {
    case 'home':
      pageNode = <HomePage />;
      break;
    case 'products':
      pageNode = <ProductsPage />;
      break;
    case 'product-detail':
      pageNode = <ProductDetailPage slug={route.slug} />;
      break;
    case 'downloads':
      pageNode = <DownloadsPage />;
      break;
    case 'changelog':
      pageNode = <ChangelogPage />;
      break;
    case 'docs':
      pageNode = <DocumentationPage initialProductId={route.productId} />;
      break;
    case 'updates':
      pageNode = <UpdatesPage />;
      break;
    case 'about':
      pageNode = <AboutPage />;
      break;
    case 'not-found':
      pageNode = <NotFoundPage path={route.path} />;
      break;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
    >
      {pageNode}
    </motion.div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <MainLayout>
          <HubRoutes />
        </MainLayout>
      </RouterProvider>
    </MotionConfig>
  );
}
