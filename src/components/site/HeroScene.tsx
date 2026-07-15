import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef, Suspense } from "react";
import type { Mesh, Group } from "three";

function GoldenTorus() {
  const ref = useRef<Mesh>(null);
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.15;
    ref.current.rotation.y += dt * 0.1;
    const { x, y } = state.pointer;
    ref.current.position.x += (x * 0.6 - ref.current.position.x) * 0.05;
    ref.current.position.y += (y * 0.4 - ref.current.position.y) * 0.05;
  });
  return (
    <mesh ref={ref} position={[1.2, 0.2, 0]}>
      <torusGeometry args={[0.9, 0.22, 64, 128]} />
      <meshStandardMaterial color="#C8A97E" metalness={1} roughness={0.15} />
    </mesh>
  );
}

function MarbleSphere() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.08;
  });
  return (
    <mesh ref={ref} position={[-1.5, -0.3, -0.5]}>
      <sphereGeometry args={[0.55, 64, 64]} />
      <meshPhysicalMaterial color="#F5F1EB" roughness={0.35} metalness={0.05} clearcoat={0.8} />
    </mesh>
  );
}

function GlassCube() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.2;
    ref.current.rotation.z += dt * 0.1;
  });
  return (
    <mesh ref={ref} position={[0.2, -1.1, 0.4]}>
      <boxGeometry args={[0.55, 0.55, 0.55]} />
      <MeshTransmissionMaterial
        thickness={0.6}
        roughness={0.05}
        transmission={1}
        ior={1.4}
        chromaticAberration={0.03}
        backside
      />
    </mesh>
  );
}

function Scene() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.3 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-y * 0.2 - group.current.rotation.x) * 0.04;
  });
  return (
    <group ref={group}>
      <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.3}>
        <GoldenTorus />
      </Float>
      <Float speed={1.5} floatIntensity={0.8}>
        <MarbleSphere />
      </Float>
      <Float speed={0.9} floatIntensity={0.5}>
        <GlassCube />
      </Float>
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 4.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#fff4dd" />
      <directionalLight position={[-3, -2, -4]} intensity={0.5} color="#C8A97E" />
      <Suspense fallback={null}>
        <Scene />
        <Environment preset="apartment" />
      </Suspense>
    </Canvas>
  );
}
