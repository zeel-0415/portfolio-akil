import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";
import styles from "./HeroScene.module.css";

const nodePositions: [number, number, number][] = [
  [2.15, 0.25, 0.25],
  [-1.45, 1.5, -0.2],
  [-1.7, -1.25, 0.1],
  [0.85, -1.85, -0.35],
];

const SystemCore = () => {
  const shellRef = useRef<Mesh>(null);
  const nodesRef = useRef<Group>(null);

  useFrame((_state, delta) => {
    if (shellRef.current) {
      shellRef.current.rotation.x += delta * 0.08;
      shellRef.current.rotation.y -= delta * 0.12;
    }

    if (nodesRef.current) {
      nodesRef.current.rotation.z += delta * 0.08;
      nodesRef.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group>
      <Float speed={1.15} rotationIntensity={0.28} floatIntensity={0.35}>
        <mesh>
          <icosahedronGeometry args={[1.15, 5]} />
          <MeshDistortMaterial
            color="#1b9bc2"
            emissive="#0b3b50"
            emissiveIntensity={0.72}
            roughness={0.2}
            metalness={0.38}
            distort={0.34}
            speed={1.35}
          />
        </mesh>

        <mesh ref={shellRef} scale={1.34}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshBasicMaterial color="#68f2d5" transparent opacity={0.2} wireframe />
        </mesh>
      </Float>

      <group ref={nodesRef}>
        {nodePositions.map((position, index) => (
          <mesh key={position.join("-")} position={position} scale={index === 0 ? 0.16 : 0.11}>
            <sphereGeometry args={[1, 18, 18]} />
            <meshStandardMaterial
              color={index === 2 ? "#ffbd59" : "#68f2d5"}
              emissive={index === 2 ? "#8a591b" : "#1d776c"}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </group>

      <mesh rotation={[Math.PI / 2.55, 0.3, 0.15]}>
        <torusGeometry args={[2.2, 0.008, 8, 120]} />
        <meshBasicMaterial color="#39d0ff" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 3.3, 0.2, -0.4]}>
        <torusGeometry args={[1.72, 0.006, 8, 120]} />
        <meshBasicMaterial color="#8fb7dc" transparent opacity={0.22} />
      </mesh>
    </group>
  );
};

const HeroScene = () => (
  <div className={styles.scene} aria-hidden="true">
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 42 }}
      dpr={[0.8, 1.25]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      performance={{ min: 0.5, max: 1, debounce: 250 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#d7fbff" />
      <pointLight position={[-4, -2, 3]} intensity={7} distance={9} color="#39d0ff" />
      <Stars radius={45} depth={18} count={420} factor={2.2} saturation={0.15} fade speed={0.2} />
      <SystemCore />
    </Canvas>
  </div>
);

export default HeroScene;
