import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ScrollToTop from "./components/ScrollToTop";
import 'react-toastify/dist/ReactToastify.css';

const Scroll3DBackground = lazy(() => import("./components/Scroll3DBackground"));
const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const HiringProof = lazy(() => import("./components/HiringProof"));
const Projects = lazy(() => import("./components/Projects"));
const GithubStats = lazy(() => import("./components/GithubStats"));
const Experience = lazy(() => import("./components/Experience"));
const HireMe = lazy(() => import("./components/HireMe"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void) => number;
  cancelIdleCallback?: (id: number) => void;
};

const shouldEnable3D = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.innerWidth < 1200) return false;

  const nav = navigator as Navigator & { deviceMemory?: number };
  const deviceMemory = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;

  if (deviceMemory <= 4 || cores <= 4) return false;
  return true;
};

const App = () => {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (!shouldEnable3D()) {
      setEnable3D(false);
      return;
    }

    const idleWindow = window as IdleWindow;
    let timeoutId = 0;
    let idleId = 0;

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(() => setEnable3D(true));
      return () => {
        if (idleId && idleWindow.cancelIdleCallback) idleWindow.cancelIdleCallback(idleId);
      };
    }

    timeoutId = window.setTimeout(() => setEnable3D(true), 900);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <div className="appShell">
      {enable3D ? (
        <Suspense fallback={null}>
          <Scroll3DBackground />
        </Suspense>
      ) : null}
      <div className="appContent">
        <Navbar />
        <Home />
        <Suspense fallback={null}>
          <About />
          <Skills />
          <HiringProof />
          <Projects />
          <GithubStats />
          <Experience />
          <HireMe />
          <Contact />
          <Footer />
        </Suspense>
        <ScrollToTop />
      </div>
    </div>
  );
};

export default App;
