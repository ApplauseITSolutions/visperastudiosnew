import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import MainLayout from './layouts/MainLayout';
import AppRoutes from './routes/AppRoutes';

function ScrollRevealManager() {
  const location = useLocation();

  useEffect(() => {
    // Wait briefly for the DOM to render on route transition
    const timer = setTimeout(() => {
      const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px', // Triggers slightly before element enters view
        threshold: 0.1,
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Reveal once
          }
        });
      }, observerOptions);

      const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale'
      );
      
      revealElements.forEach((el) => {
        // If element is already in viewport view on initial render, activate it immediately
        const rect = el.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)) {
          el.classList.add('active');
        } else {
          observer.observe(el);
        }
      });

      return () => {
        revealElements.forEach((el) => observer.unobserve(el));
        observer.disconnect();
      };
    }, 150);

    return () => clearTimeout(timer);
  }, [location]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ScrollRevealManager />
        <MainLayout>
          <AppRoutes />
        </MainLayout>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
