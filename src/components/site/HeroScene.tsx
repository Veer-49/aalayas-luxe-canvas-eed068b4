import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from "@react-three/drei";
import { useRef, Suspense, useMemo } from "react";
import type { Mesh, Group } from "three";
import * as THREE from "three";

/** Slim golden arch — echoes doorways, mouldings, arched windows. */
function GoldArch() {
  const ref = useRef<Mesh>(null);
  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.08;
    const { x, y } = state.pointer;
    ref.current.position.x += (1.3 + x * 0.25 - ref.current.position.x) * 0.04;
    ref.current.position.y += (0.15 + y * 0.15 - ref.current.position.y) * 0.04;
  });
  return (
    <mesh ref={ref} position={[1.3, 0.15, 0]}>
      <torusGeometry args={[1.05, 0.045, 48, 160, Math.PI]} />
      <meshStandardMaterial color="#C8A97E" metalness={1} roughness={0.18} />
    </mesh>
  );
}

/** Travertine plinth — a quiet stone base, softly lit. */
function StonePlinth() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.05;
  });
  return (
    <mesh ref={ref} position={[-1.35, -0.55, -0.4]} castShadow receiveShadow>
      <cylinderGeometry args={[0.55, 0.6, 1.15, 64]} />
      <meshPhysicalMaterial
        color="#EAE0D2"
        roughness={0.55}
        metalness={0.02}
        clearcoat={0.25}
        sheen={0.5}
        sheenColor={"#d9c7a8"}
      />
    </mesh>
  );
}

/** Sheer glass panel — like a hanging curtain of light. */
function SheerPanel() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = Math.sin(t * 0.35) * 0.18;
    ref.current.position.y = -0.2 + Math.sin(t * 0.6) * 0.04;
  });
  return (
    <mesh ref={ref} position={[0.1, -0.2, 0.6]}>
      <planeGeometry args={[1.15, 1.7, 32, 32]} />
      <MeshTransmissionMaterial
        thickness={0.35}
        roughness={0.08}
        transmission={1}
        ior={1.35}
        chromaticAberration={0.02}
        attenuationColor={"#f6ecd8"}
        attenuationDistance={2.2}
        backside
      />
    </mesh>
  );
}

/** Slow drifting gold particles — dust in a shaft of sun. */
function DustMotes() {
  const group = useRef<Group>(null);
  const positions = useMemo(
    () =>
      Array.from({ length: 24 }).map(() => ({
        p: [
          (Math.random() - 0.5) * 4.5,
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 2 - 0.3,
        ] as [number, number, number],
        s: 0.008 + Math.random() * 0.014,
        speed: 0.05 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
      })),
    [],
  );
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((c, i) => {
      const d = positions[i];
      c.position.y = d.p[1] + Math.sin(t * d.speed + d.phase) * 0.4;
      c.position.x = d.p[0] + Math.cos(t * d.speed * 0.6 + d.phase) * 0.2;
    });
  });
  return (
    <group ref={group}>
      {positions.map((d, i) => (
        <mesh key={i} position={d.p}>
          <sphereGeometry args={[d.s, 12, 12]} />
          <meshBasicMaterial color="#E8CC96" transparent opacity={0.75} />
        </mesh>
      ))}
    </group>
  );
}

/** A thin ring — brass detail, like a light fixture halo. */
function BrassHalo() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.12;
    ref.current.rotation.z += dt * 0.05;
  });
  return (
    <mesh ref={ref} position={[-0.2, 0.9, 0.2]} rotation={[Math.PI / 2.4, 0, 0]}>
      <torusGeometry args={[0.55, 0.012, 24, 128]} />
      <meshStandardMaterial color="#D8B98A" metalness={1} roughness={0.22} />
    </mesh>
  );
}

function Scene() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.22 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-y * 0.12 - group.current.rotation.x) * 0.04;
  });
  return (
    <group ref={group}>
      <Float speed={1.1} floatIntensity={0.45} rotationIntensity={0.2}>
        <GoldArch />
      </Float>
      <Float speed={0.7} floatIntensity={0.25}>
        <StonePlinth />
      </Float>
      <Float speed={0.9} floatIntensity={0.35}>
        <SheerPanel />
      </Float>
      <Float speed={1.3} floatIntensity={0.5}>
        <BrassHalo />
      </Float>
      <DustMotes />
      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.35}
        scale={6}
        blur={2.6}
        far={3}
        color="#3a2f22"
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0.1, 4.4], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.Fog("#F5EFE4", 5, 9);
      }}
    >
      {/* Warm interior lighting — like late afternoon sun through sheers */}
      <ambientLight intensity={0.55} color="#fdf3df" />
      <directionalLight
        position={[4, 5, 3]}
        intensity={1.6}
        color="#ffe4b5"
        castShadow
      />
      <spotLight
        position={[-3, 4, 2]}
        angle={0.5}
        penumbra={1}
        intensity={1.1}
        color="#C8A97E"
      />
      <pointLight position={[0, -2, 2]} intensity={0.4} color="#f8e6c2" />
      <Suspense fallback={null}>
        <Scene />
        <Environment preset="apartment" />
      </Suspense>
    </Canvas>
  );
}
