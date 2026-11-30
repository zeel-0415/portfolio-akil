import { lazy, Suspense, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import EvidenceStrip from "./components/EvidenceStrip";
import ErrorBoundary from "./components/ErrorBoundary";
import DeferredSection from "./components/DeferredSection";
import ScrollToTop from "./components/ScrollToTop";

const Projects = lazy(() => import("./components/Projects"));
const ArchitectConsole = lazy(() => import("./components/ArchitectConsole"));
const Experience = lazy(() => import("./components/Experience"));
const Skills = lazy(() => import("./components/Skills"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

type LazySectionProps = {
  children: ReactNode;
  label: string;
  minHeight?: number;
  defer?: boolean;
};

const LazySection = ({ children, label, minHeight, defer = true }: LazySectionProps) => {
  const content = (
    <ErrorBoundary label={label}>
      <Suspense fallback={<div className="sectionLoader" role="status">Loading {label.toLowerCase()}…</div>}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );

  return defer ? (
    <DeferredSection label={label} minHeight={minHeight}>
      {content}
    </DeferredSection>
  ) : (
    content
  );
};

const App = () => (
  <MotionConfig reducedMotion="user">
    <div className="appShell">
      <a className="skipLink" href="#main-content">
        Skip to main content
      </a>
      <div className="appContent">
        <Navbar />
        <main id="main-content">
          <Home />
          <EvidenceStrip />
          <LazySection label="Selected work" defer={false}>
            <Projects />
          </LazySection>
          <LazySection label="Architecture Lab" minHeight={700}>
            <ArchitectConsole />
          </LazySection>
          <LazySection label="Experience" minHeight={760}>
            <Experience />
          </LazySection>
          <LazySection label="Skills" minHeight={620}>
            <Skills />
          </LazySection>
          <LazySection label="About" minHeight={620}>
            <About />
          </LazySection>
          <LazySection label="Contact" minHeight={620}>
            <Contact />
          </LazySection>
        </main>
        <LazySection label="Footer" minHeight={120}>
          <Footer />
        </LazySection>
        <ScrollToTop />
      </div>
    </div>
  </MotionConfig>
);

export default App;
