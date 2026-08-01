import { Suspense, lazy, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PageTransition from "./components/layout/PageTransition";
import Background from "./components/effects/Background";
import CursorGlow from "./components/effects/CursorGlow";
import ScrollProgress from "./components/effects/ScrollProgress";
import LoadingScreen from "./components/effects/LoadingScreen";
import Home from "./pages/Home";

// Route-level code splitting — Home stays eager for instant first paint.
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));

const titles: Record<string, string> = {
  "/": "Muhamad Hamudi — Full Stack Web Developer",
  "/projects": "Projects & Experience | Muhamad Hamudi",
  "/about": "About & Skills | Muhamad Hamudi",
  "/services": "Services & Contact | Muhamad Hamudi",
};

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  // Smooth scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  // Loading screen on first visit
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timeout);
  }, []);

  // Dynamic title + scroll restoration per route
  useEffect(() => {
    document.title = titles[location.pathname] ?? "Muhamad Hamudi — Portfolio";
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, location.hash]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary focus:shadow-neu"
      >
        Skip to content
      </a>

      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <Background />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />

      <div id="main">
        <AnimatePresence mode="wait">
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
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
                path="/about"
                element={
                  <PageTransition>
                    <About />
                  </PageTransition>
                }
              />
              <Route
                path="/services"
                element={
                  <PageTransition>
                    <Services />
                  </PageTransition>
                }
              />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </div>

      <Footer />
    </>
  );
}
