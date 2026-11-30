import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import EvidenceStrip from "./components/EvidenceStrip";
import ScrollToTop from "./components/ScrollToTop";

const Projects = lazy(() => import("./components/Projects"));
const ArchitectConsole = lazy(() => import("./components/ArchitectConsole"));
const Experience = lazy(() => import("./components/Experience"));
const Skills = lazy(() => import("./components/Skills"));
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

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
          <Suspense fallback={null}>
            <Projects />
            <ArchitectConsole />
            <Experience />
            <Skills />
            <About />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <ScrollToTop />
      </div>
    </div>
  </MotionConfig>
);

export default App;
