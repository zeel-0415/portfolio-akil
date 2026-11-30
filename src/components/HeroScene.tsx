import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import styles from "./HeroScene.module.css";

const readAccent = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "currentColor";

const HeroScene = () => {
  const [accent, setAccent] = useState(readAccent);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const updateAccent = () => setAccent(readAccent());
    const observer = new MutationObserver(updateAccent);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    media.addEventListener("change", updateAccent);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", updateAccent);
    };
  }, []);

  return (
    <div className={styles.scene} aria-hidden="true">
      <Canvas
        key={accent}
        camera={{ position: [0, 0, 5.2], fov: 40 }}
        dpr={[0.8, 1.25]}
        frameloop="demand"
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={2.2} />
        <directionalLight position={[3, 4, 5]} intensity={3.4} />
        <directionalLight position={[-4, -2, 2]} intensity={1.4} />
        <mesh rotation={[0.42, -0.32, 0.16]} scale={1.34}>
          <torusKnotGeometry args={[1.15, 0.38, 112, 14, 2, 3]} />
          <meshStandardMaterial color={accent} flatShading roughness={0.5} metalness={0.06} />
        </mesh>
      </Canvas>
    </div>
  );
};

export default HeroScene;
