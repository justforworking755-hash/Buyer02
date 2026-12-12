/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, PageId } from './data/navigation';
import { MenuCategoryId } from './data/menu';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

function resolvePageFromPath(pathname: string): PageId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = NAV_ITEMS.find((item) => item.path === normalized);
  return match ? match.id : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    resolvePageFromPath(window.location.pathname)
  );
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<MenuCategoryId | 'all'>('all');

  const navigate = useCallback((page: PageId, category: MenuCategoryId | 'all' = 'all') => {
    setCurrentPage(page);
    if (page === 'menu') {
      setMenuCategoryFilter(category);
    }

    const navItem = NAV_ITEMS.find((item) => item.id === page);
    if (navItem && window.location.pathname !== navItem.path) {
      window.history.pushState({ page }, '', navItem.path);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const activeMeta = NAV_ITEMS.find((item) => item.id === currentPage) ?? NAV_ITEMS[0];
    document.title = activeMeta.pageTitle;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', activeMeta.metaDescription);
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F4EC] text-[#302923] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#29201B] focus:text-[#F8F4EC] focus:text-sm"
      >
        Skip to content
      </a>

      <Header currentPage={currentPage} onNavigate={(page) => navigate(page)} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'menu' && (
          <MenuPage key={menuCategoryFilter} initialCategory={menuCategoryFilter} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={(page) => navigate(page)} />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />
      <BackToTop />
    </div>
  );
}
