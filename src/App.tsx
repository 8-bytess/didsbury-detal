import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Treatments } from './pages/Treatments';
import { TreatmentDetail } from './pages/TreatmentDetail';
import { TreatmentFees } from './pages/TreatmentFees';
import { Emergency } from './pages/Emergency';
import { Gallery } from './pages/Gallery';
import { Faqs } from './pages/Faqs';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Contact } from './pages/Contact';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo(0, 0);
    };

    // Intercept internal anchor clicks
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (
        href &&
        href.startsWith('/') &&
        !href.startsWith('//') &&
        !target.getAttribute('target') &&
        !href.includes('#')
      ) {
        e.preventDefault();
        window.history.pushState({}, '', href);
        setCurrentPath(href);
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  const renderPage = () => {
    const cleanPath = currentPath.replace(/\/+$/, '') || '/';

    if (cleanPath === '/') {
      return <Home />;
    }

    if (cleanPath === '/about' || cleanPath === '/about-us') {
      return <About />;
    }

    if (cleanPath === '/treatments') {
      return <Treatments />;
    }

    if (cleanPath.startsWith('/treatments/')) {
      const slug = cleanPath.replace('/treatments/', '');
      return <TreatmentDetail slug={slug} />;
    }

    if (cleanPath === '/fees' || cleanPath === '/treatment-fees') {
      return <TreatmentFees />;
    }

    if (
      cleanPath === '/emergency' ||
      cleanPath === '/emergency-dentist-manchester' ||
      cleanPath === '/24-hour-dentist-manchester' ||
      cleanPath === '/emergency-dentist-manchester-lp'
    ) {
      return <Emergency />;
    }

    if (cleanPath === '/gallery' || cleanPath === '/quick-smile') {
      return <Gallery />;
    }

    if (cleanPath === '/faqs' || cleanPath === '/private-dentists-faqs') {
      return <Faqs />;
    }

    if (cleanPath === '/blog') {
      return <Blog />;
    }

    if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.replace('/blog/', '');
      return <BlogPost slug={slug} />;
    }

    if (cleanPath === '/contact' || cleanPath === '/appointments') {
      return <Contact />;
    }

    if (cleanPath === '/privacy-policy') {
      return <PrivacyPolicy />;
    }

    // Default fallback
    return <Home />;
  };

  return (
    <div className="flex flex-col min-h-screen bg-paper-100 text-ink-950 font-sans selection:bg-electric selection:text-white relative">
      {/* Header with status bar and navigation */}
      <Header currentPath={currentPath} />

      {/* Page Content */}
      <main className="flex-1">{renderPage()}</main>

      {/* Complete Editorial Footer */}
      <Footer />
    </div>
  );
}

export default App;
