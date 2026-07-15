import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import { useRef, Suspense } from "react";
import type { Group, Mesh } from "three";

/**
 * Interior-design themed hero scene:
 * - A slow-turning gilded archway (a signature architectural motif)
 * - A travertine plinth grounding the composition
 * - A suspended silk-like drape panel catching light
 * - A small brass sphere as a sculptural accent
 * Warm interior lighting + soft contact shadows evoke a gallery room.
 */

function Archway() {
  const ref = useRef<Mesh>(null);
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.08;
    const { x, y } = state.pointer;
    ref.current.rotation.x += (-y * 0.08 - ref.current.rotation.x) * 0.04;
    ref.current.position.x += (x * 0.3 - ref.current.position.x) * 0.05;
  });
  return (
    <mesh ref={ref} position={[0.6, 0.35, 0]}>
      {/* Half-torus (Math.PI) → elegant arch silhouette */}
      <torusGeometry args={[1.05, 0.055, 48, 96, Math.PI]} />
      <meshStandardMaterial
        color="#C8A97E"
        metalness={1}
        roughness={0.18}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}

function Plinth() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.05;
  });
  return (
    <mesh ref={ref} position={[-1.35, -0.55, -0.2]} castShadow receiveShadow>
      <cylinderGeometry args={[0.42, 0.46, 1.1, 64]} />
      <meshPhysicalMaterial
        color="#EFE6D8"
        roughness={0.55}
        metalness={0.02}
        clearcoat={0.35}
        clearcoatRoughness={0.4}
        sheen={0.5}
        sheenColor="#D9C6A5"
      />
    </mesh>
  );
}

function SilkDrape() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.z = Math.sin(t * 0.4) * 0.06;
    ref.current.rotation.y = Math.sin(t * 0.3) * 0.08;
  });
  return (
    <mesh ref={ref} position={[1.55, -0.2, -0.6]} rotation={[0, -0.35, 0]}>
      <planeGeometry args={[1.1, 1.9, 24, 40]} />
      <meshPhysicalMaterial
        color="#F5EFE4"
        roughness={0.9}
        metalness={0}
        sheen={1}
        sheenColor="#C8A97E"
        transmission={0.15}
        thickness={0.3}
        side={2}
      />
    </mesh>
  );
}

function BrassOrb() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.2;
  });
  return (
    <mesh ref={ref} position={[-1.3, 0.35, 0.3]}>
      <sphereGeometry args={[0.22, 64, 64]} />
      <meshStandardMaterial color="#8A6A3A" metalness={1} roughness={0.25} />
    </mesh>
  );
}

function Scene() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.18 - group.current.rotation.y) * 0.03;
    group.current.rotation.x += (-y * 0.1 - group.current.rotation.x) * 0.03;
  });
  return (
    <group ref={group} position={[0, -0.1, 0]}>
      <Float speed={0.9} floatIntensity={0.35} rotationIntensity={0.15}>
        <Archway />
      </Float>
      <Float speed={0.6} floatIntensity={0.15}>
        <Plinth />
      </Float>
      <Float speed={0.7} floatIntensity={0.25}>
        <BrassOrb />
      </Float>
      <SilkDrape />
      <ContactShadows
        position={[0, -1.15, 0]}
        opacity={0.35}
        scale={7}
        blur={2.6}
        far={2.2}
        color="#3a2e20"
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0.15, 4.4], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Warm interior lighting — a sunlit room feel */}
      <ambientLight intensity={0.45} color="#f6ead6" />
      <directionalLight
        position={[4.5, 5.5, 4]}
        intensity={1.6}
        color="#fff1d6"
      />
      <directionalLight
        position={[-4, 1.5, -3]}
        intensity={0.45}
        color="#C8A97E"
      />
      <pointLight position={[0, -2, 2]} intensity={0.35} color="#f2e2c0" />
      <Suspense fallback={null}>
        <Scene />
        <Environment preset="apartment" />
      </Suspense>
    </Canvas>
  );
}
