import { Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LazyMotion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTransition from './components/layout/PageTransition';
import ScrollToTop from './components/layout/ScrollToTop';
import Home from './pages/Home';

import { lazy, Suspense } from 'react';
import { useLenis } from './hooks/useLenis';
import BackgroundGrid from './components/ui/BackgroundGrid';

const About = lazy(() => import('./pages/About'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Clients = lazy(() => import('./pages/Clients'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ClientConcepts = lazy(() => import('./pages/ClientConcepts'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const WebDeveloperKanpur = lazy(() => import('./pages/WebDeveloperKanpur'));
const AppDeveloperKanpur = lazy(() => import('./pages/AppDeveloperKanpur'));
const SaasSoftwareKanpur = lazy(() => import('./pages/SaasSoftwareKanpur'));
const GraphicDesignerKanpur = lazy(() => import('./pages/GraphicDesignerKanpur'));
const WorkDetail = lazy(() => import('./pages/WorkDetail'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const BlogPost = lazy(() => import('./pages/BlogPost'));

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<div className="min-h-[100svh]" />}>
      <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />
          <Route
            path="/projects"
            element={
              <PageTransition>
                <Projects />
              </PageTransition>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <PageTransition>
                <ProjectDetail />
              </PageTransition>
            }
          />
          <Route
            path="/client-concepts"
            element={
              <PageTransition>
                <Suspense fallback={<div className="min-h-[100svh]" />}>
                  <ClientConcepts />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/services/:slug"
            element={
              <PageTransition>
                <Suspense fallback={<div className="min-h-[100svh]" />}>
                  <ServiceDetail />
                </Suspense>
              </PageTransition>
            }
          />
          <Route
            path="/web-developer-kanpur"
            element={
              <PageTransition>
                <WebDeveloperKanpur />
              </PageTransition>
            }
          />
          <Route
            path="/app-developer-kanpur"
            element={
              <PageTransition>
                <AppDeveloperKanpur />
              </PageTransition>
            }
          />
          <Route
            path="/saas-software-kanpur"
            element={
              <PageTransition>
                <SaasSoftwareKanpur />
              </PageTransition>
            }
          />
          <Route
            path="/graphic-designer-kanpur"
            element={
              <PageTransition>
                <GraphicDesignerKanpur />
              </PageTransition>
            }
          />
          <Route
            path="/work/:slug"
            element={
              <PageTransition>
                <WorkDetail />
              </PageTransition>
            }
          />
          <Route
            path="/blog"
            element={
              <PageTransition>
                <BlogIndex />
              </PageTransition>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <PageTransition>
                <BlogPost />
              </PageTransition>
            }
          />
          <Route
            path="/clients"
            element={
              <PageTransition>
                <Clients />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <PageTransition>
                <PrivacyPolicy />
              </PageTransition>
            }
          />
          <Route
            path="/terms-of-service"
            element={
              <PageTransition>
                <TermsOfService />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default function App() {
  useLenis(); // Initialize smooth scroll

  return (
    <HelmetProvider>
      <LazyMotion features={loadMotionFeatures}>
        <div className="noise-overlay min-h-screen relative" style={{ background: '#0B0C10' }}>
          <BackgroundGrid />
          <div className="relative z-10">
            <AppRoutes />
          </div>
          <Analytics />
        </div>
      </LazyMotion>
    </HelmetProvider>
  );
}
