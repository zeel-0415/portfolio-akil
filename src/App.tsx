import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ScrollToTop from "./components/ScrollToTop";
import 'react-toastify/dist/ReactToastify.css';

const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const HiringProof = lazy(() => import("./components/HiringProof"));
const Projects = lazy(() => import("./components/Projects"));
const ArchitectConsole = lazy(() => import("./components/ArchitectConsole"));
const GithubStats = lazy(() => import("./components/GithubStats"));
const Experience = lazy(() => import("./components/Experience"));
const HireMe = lazy(() => import("./components/HireMe"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

const App = () => {
  return (
    <div className="appShell">
      <div className="appContent">
        <Navbar />
        <Home />
        <Suspense fallback={null}>
          <About />
          <Skills />
          <HiringProof />
          <Projects />
          <ArchitectConsole />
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
