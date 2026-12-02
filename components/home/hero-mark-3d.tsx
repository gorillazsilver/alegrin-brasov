"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { MARK, MARK_BOX, type Pt } from "@/lib/logo-geometry";

/*
 * The hero's one 3D moment: the logo mark, extruded and glazed, turning
 * slowly like a chicken on the spit over a bed of embers. The pointer tilts
 * it; a tap gives it a spin. Loaded lazily (see hero.tsx), drawn only while
 * on screen.
 */

const SCALE = 3.4 / MARK_BOX.height;

function toShape(points: readonly Pt[], hole?: readonly Pt[]) {
  const flip = (p: Pt) => new THREE.Vector2((p[0] - MARK_BOX.width / 2) * SCALE, (MARK_BOX.height / 2 - p[1]) * SCALE);
  const shape = new THREE.Shape(points.map(flip));
  if (hole) shape.holes.push(new THREE.Path(hole.map(flip)));
  return shape;
}

function Piece({
  points,
  hole,
  color,
  depth,
  z = 0,
}: {
  points: readonly Pt[];
  hole?: readonly Pt[];
  color: string;
  depth: number;
  z?: number;
}) {
  const geometry = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(toShape(points, hole), {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.05,
      bevelSegments: 4,
      curveSegments: 4,
    });
    g.translate(0, 0, -depth / 2 + z);
    g.computeVertexNormals();
    return g;
  }, [points, hole, depth, z]);

  return (
    <mesh geometry={geometry} castShadow>
      <meshPhysicalMaterial color={color} roughness={0.38} metalness={0.05} clearcoat={0.8} clearcoatRoughness={0.25} sheen={0.4} sheenColor="#ffd98a" />
    </mesh>
  );
}

/** Embers rising from below, additive, recycled at the top. */
/** Small seeded random, so the embers are the same on every render. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Embers({ count = 90 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const { positions, speeds, colors } = useMemo(() => {
    const random = seeded(2002);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const palette = [new THREE.Color("#f6b73c"), new THREE.Color("#e01e48"), new THREE.Color("#ffd98a"), new THREE.Color("#c8642b")];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (random() - 0.5) * 4.2;
      positions[i * 3 + 1] = -2.6 + random() * 5;
      positions[i * 3 + 2] = (random() - 0.5) * 2.4;
      speeds[i] = 0.35 + random() * 0.8;
      const c = palette[i % palette.length];
      colors.set([c.r, c.g, c.b], i * 3);
    }
    return { positions, speeds, colors };
  }, [count]);

  useFrame((state, delta) => {
    const attr = points.current?.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (!attr) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let y = attr.getY(i) + speeds[i] * delta;
      if (y > 2.6) y = -2.6;
      attr.setY(i, y);
      attr.setX(i, attr.getX(i) + Math.sin(t * 1.3 + i) * 0.0025);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} vertexColors transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

function Rig({ pointerRef, kickRef }: { pointerRef: React.RefObject<{ x: number; y: number }>; kickRef: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const velocity = useRef(0.55);
  const fire = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    /* A tap adds spin, which bleeds back to the resting turn. */
    if (kickRef.current) {
      velocity.current += kickRef.current;
      kickRef.current = 0;
    }
    velocity.current += (0.55 - velocity.current) * Math.min(1, delta * 1.6);
    /* Scrolling past the hero speeds the spit up a little. */
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    spin.current += delta * (velocity.current + scroll * 2.2);
    g.rotation.y = spin.current;
    const p = pointerRef.current ?? { x: 0, y: 0 };
    g.rotation.x += (p.y * 0.28 - g.rotation.x) * 0.06;
    g.rotation.z += (-p.x * 0.12 - g.rotation.z) * 0.06;
    g.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.08;
    if (fire.current) fire.current.intensity = 26 + Math.sin(state.clock.elapsedTime * 9) * 4 + Math.sin(state.clock.elapsedTime * 23) * 3;
  });

  return (
    <>
      <hemisphereLight args={["#fff3df", "#c8642b", 1.1]} />
      <directionalLight position={[-3, 4, 5]} intensity={2.6} color="#fffaf0" />
      <directionalLight position={[4, 1, -4]} intensity={3} color="#e01e48" />
      <pointLight ref={fire} position={[0, -2.6, 1.2]} intensity={26} distance={8} color="#ff8a2a" />
      <group ref={group}>
        <Piece points={MARK.head} hole={MARK.eye} color="#16394a" depth={0.62} />
        <Piece points={MARK.comb} color="#e01e48" depth={0.42} />
        <Piece points={MARK.wattle} color="#e01e48" depth={0.38} />
        <Piece points={MARK.beak} color="#f6b73c" depth={0.42} />
      </group>
      <Embers />
    </>
  );
}

export default function HeroMark3D({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const kick = useRef(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !document.hidden));
    observer.observe(el);
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      onPointerDown={() => {
        kick.current = 9;
      }}
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 8.6], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          onReady?.();
        }}
      >
        <Rig pointerRef={pointer} kickRef={kick} />
      </Canvas>
    </div>
  );
}
