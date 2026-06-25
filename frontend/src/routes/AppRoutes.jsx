import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy-loaded pages — each page becomes its own JS chunk
const Home          = lazy(() => import('../pages/Home'));
const About         = lazy(() => import('../pages/About'));
const Services      = lazy(() => import('../pages/Services'));
const ServiceDetail = lazy(() => import('../pages/ServiceDetail'));
const OurWork       = lazy(() => import('../pages/OurWork'));
const Clients       = lazy(() => import('../pages/Clients'));
const Contact       = lazy(() => import('../pages/Contact'));
const NotFound      = lazy(() => import('../pages/NotFound'));

// Minimal inline fallback — no extra component needed
const PageLoader = () => (
  <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
    <div className="w-10 h-10 border-2 border-[#fc8806] border-t-transparent rounded-full animate-spin" />
  </div>
);

const AppRoutes = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route path="/"                element={<Home />} />
      <Route path="/about"           element={<About />} />
      <Route path="/services"        element={<Services />} />
      <Route path="/services/:slug"  element={<ServiceDetail />} />
      <Route path="/our-work"        element={<OurWork />} />
      <Route path="/clients"         element={<Clients />} />
      <Route path="/contact"         element={<Contact />} />
      <Route path="*"                element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
