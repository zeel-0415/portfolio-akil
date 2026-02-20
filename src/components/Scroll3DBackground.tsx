import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Sphere, TorusKnot } from "@react-three/drei";
import { Group, MathUtils } from "three";
import styles from "./Scroll3DBackground.module.css";

type SceneProps = { progressRef: MutableRefObject<number> };

const ScrollShapes = ({ progressRef }: SceneProps) => {
  const groupRef = useRef<Group>(null);
  const detailGroupRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const target = progressRef.current;
    groupRef.current.rotation.y += delta * 0.18;
    groupRef.current.rotation.x = MathUtils.lerp(
      groupRef.current.rotation.x,
      -0.22 + target * 0.75,
      0.055
    );
    groupRef.current.position.y = MathUtils.lerp(
      groupRef.current.position.y,
      0.8 - target * 2.1,
      0.05
    );

    const t = state.clock.getElapsedTime();
    groupRef.current.position.x = Math.sin(t * 0.3) * 0.16;

    if (detailGroupRef.current) {
      detailGroupRef.current.rotation.x += delta * 0.07;
      detailGroupRef.current.rotation.z -= delta * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <TorusKnot args={[1.1, 0.28, 80, 14]} position={[-2.8, 0.1, -1.4]}>
        <meshStandardMaterial color="#39d0ff" metalness={0.62} roughness={0.18} />
      </TorusKnot>

      <Icosahedron args={[1.06, 0]} position={[2.8, 1.1, -2.2]}>
        <meshStandardMaterial color="#68f2d5" metalness={0.3} roughness={0.3} />
      </Icosahedron>

      <Sphere args={[0.9, 20, 20]} position={[0.6, -1.6, -1.8]}>
        <meshStandardMaterial color="#ffbd59" metalness={0.26} roughness={0.4} />
      </Sphere>

      <group ref={detailGroupRef}>
        <mesh position={[-0.9, 1.35, -2.3]} rotation={[0.3, 0.8, 0.2]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color="#8cc5ff" metalness={0.55} roughness={0.27} />
        </mesh>
        <mesh position={[1.75, -0.4, -2.6]} rotation={[0.2, 0.3, 0.3]}>
          <torusGeometry args={[0.55, 0.09, 10, 24]} />
          <meshStandardMaterial color="#79ffd2" metalness={0.52} roughness={0.28} />
        </mesh>
        <mesh position={[-2.1, -1.1, -2.5]} rotation={[0.6, 0.2, 0.5]}>
          <boxGeometry args={[0.62, 0.62, 0.62]} />
          <meshStandardMaterial color="#ffd189" metalness={0.3} roughness={0.42} />
        </mesh>
      </group>
    </group>
  );
};

const Scroll3DBackground = () => {
  const [progressCSS, setProgressCSS] = useState(0);
  const progressRef = useRef(0);
  const hostRef = useRef<HTMLDivElement>(null);
  const isMotionReduced = useMemo(
    () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useEffect(() => {
    if (isMotionReduced) return;

    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const doc = document.documentElement;
        const maxScroll = doc.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        const next = Math.min(1, Math.max(0, ratio));
        progressRef.current = next;
        if (hostRef.current) {
          hostRef.current.style.setProperty("--scroll-progress", next.toFixed(3));
        }
        setProgressCSS((prev) => (Math.abs(prev - next) > 0.05 ? next : prev));
        rafId = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isMotionReduced]);

  if (isMotionReduced) {
    return null;
  }

  return (
    <div
      ref={hostRef}
      className={styles.scrollBackground}
      aria-hidden="true"
      style={{ "--scroll-progress": progressCSS.toFixed(3) } as CSSProperties}
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 42 }}
        dpr={[0.8, 1]}
        gl={{ antialias: false, powerPreference: "low-power", alpha: true, depth: false }}
        performance={{ min: 0.5, max: 1, debounce: 250 }}
      >
        <fog attach="fog" args={["#03050b", 6, 14]} />
        <ambientLight intensity={0.28} />
        <directionalLight intensity={0.74} position={[3, 3, 2]} color="#98f7ff" />
        <pointLight intensity={0.45} position={[-4, -2, 3]} color="#58b6ff" />
        <ScrollShapes progressRef={progressRef} />
      </Canvas>
      <div className={styles.aurora} />
      <div className={`${styles.orb} ${styles.orbOne}`} />
      <div className={`${styles.orb} ${styles.orbTwo}`} />
      <div className={`${styles.orb} ${styles.orbThree}`} />
      <div className={styles.overlay} />
    </div>
  );
};

export default Scroll3DBackground;
