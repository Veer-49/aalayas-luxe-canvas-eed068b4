import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  MeshReflectorMaterial,
  Lightformer,
  Float,
} from "@react-three/drei";
import { useRef, Suspense } from "react";
import type { Mesh, Group } from "three";
import * as THREE from "three";

/**
 * Sculptural centerpiece — a flowing polished-brass ribbon.
 * Reads like a Zaha-Hadid parametric form: architectural, sensual, singular.
 */
function Ribbon() {
  const ref = useRef<Mesh>(null);
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.18;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.15;
    const { x, y } = state.pointer;
    ref.current.position.x += (x * 0.25 - ref.current.position.x) * 0.04;
    ref.current.position.y += (0.2 + y * 0.15 - ref.current.position.y) * 0.04;
  });
  return (
    <mesh ref={ref} position={[0, 0.2, 0]} castShadow>
      <torusKnotGeometry args={[0.95, 0.24, 320, 48, 2, 3]} />
      <meshPhysicalMaterial
        color="#C8A97E"
        metalness={1}
        roughness={0.16}
        clearcoat={1}
        clearcoatRoughness={0.15}
        envMapIntensity={1.6}
      />
    </mesh>
  );
}

/** A slim brass halo drifting behind — hint of a chandelier. */
function Halo() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.z += dt * 0.05;
  });
  return (
    <mesh ref={ref} position={[0, 0.2, -1.4]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.9, 0.008, 16, 200]} />
      <meshStandardMaterial
        color="#E8CC96"
        metalness={1}
        roughness={0.3}
        transparent
        opacity={0.75}
      />
    </mesh>
  );
}

/** Polished marble floor with soft reflection — grounds the piece. */
function MarbleFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, 0]} receiveShadow>
      <planeGeometry args={[24, 24]} />
      <MeshReflectorMaterial
        blur={[400, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={22}
        roughness={0.85}
        depthScale={1.1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#EDE4D3"
        metalness={0.15}
        mirror={0.35}
      />
    </mesh>
  );
}

function Scene() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.15 - group.current.rotation.y) * 0.03;
    group.current.rotation.x += (-y * 0.08 - group.current.rotation.x) * 0.03;
  });

  return (
    <group ref={group}>
      <Float speed={0.9} floatIntensity={0.35} rotationIntensity={0}>
        <Ribbon />
      </Float>
      <Halo />
      <MarbleFloor />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      shadows
      camera={{ position: [0, 0.4, 4.6], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.Fog("#F5EFE4", 6, 11);
      }}
    >
      {/* Cinematic warm interior lighting */}
      <ambientLight intensity={0.45} color="#fdf3df" />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.8}
        color="#ffe0b0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight
        position={[-4, 5, 2]}
        angle={0.5}
        penumbra={1}
        intensity={1.2}
        color="#C8A97E"
      />
      <pointLight position={[0, -1, 3]} intensity={0.35} color="#f8e6c2" />

      <Suspense fallback={null}>
        <Scene />
        <Environment resolution={256}>
          {/* Custom lightformers — window-like key light + warm rim */}
          <Lightformer
            form="rect"
            intensity={4}
            position={[3, 3, 2]}
            scale={[3, 4, 1]}
            color="#fff1d6"
          />
          <Lightformer
            form="rect"
            intensity={2.5}
            position={[-3, 2, -1]}
            scale={[2, 3, 1]}
            color="#E8CC96"
          />
          <Lightformer
            form="ring"
            intensity={2}
            position={[0, -2, 3]}
            scale={2}
            color="#f6ecd8"
          />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
