import { lazy, Suspense } from "react";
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
  <div className="appShell">
    <div className="appContent">
      <Navbar />
      <Home />
      <EvidenceStrip />
      <Suspense fallback={null}>
        <Projects />
        <ArchitectConsole />
        <Experience />
        <Skills />
        <About />
        <Contact />
        <Footer />
      </Suspense>
      <ScrollToTop />
    </div>
  </div>
);

export default App;
