"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { StudioHotspotId } from "./studioHotspots";

export type StudioRenderTier = "desktop" | "tablet" | "mobile";

interface PortfolioSceneProps {
  isDark: boolean;
  tier: StudioRenderTier;
  reducedMotion: boolean;
  activeHotspot: StudioHotspotId | null;
  getTouchOffset: () => { x: number; y: number };
  onHoverHotspot: (id: StudioHotspotId | null) => void;
  onSelectHotspot: (id: StudioHotspotId) => void;
}

interface NeuralLinkProps {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  opacity?: number;
}

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function NeuralLink({ start, end, color, opacity = 0.72 }: NeuralLinkProps) {
  const { midpoint, length, quaternion } = useMemo(() => {
    const startVec = new THREE.Vector3(...start);
    const endVec = new THREE.Vector3(...end);
    const delta = new THREE.Vector3().subVectors(endVec, startVec);
    const dist = delta.length();
    const mid = new THREE.Vector3()
      .addVectors(startVec, endVec)
      .multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      Y_AXIS,
      delta.clone().normalize()
    );
    return {
      midpoint: [mid.x, mid.y, mid.z] as [number, number, number],
      length: dist,
      quaternion: quat,
    };
  }, [start, end]);

  return (
    <mesh position={midpoint} quaternion={quaternion}>
      <cylinderGeometry args={[0.008, 0.008, length, 6]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.32}
        transparent
        opacity={opacity}
        roughness={0.4}
      />
    </mesh>
  );
}

/**
 * Procedural 3D Digital Studio workstation diorama with interactive modules and theme-aware illumination.
 */
export function PortfolioScene({
  isDark,
  tier,
  reducedMotion,
  activeHotspot,
  getTouchOffset,
  onHoverHotspot,
  onSelectHotspot,
}: PortfolioSceneProps) {
  const { invalidate } = useThree();
  const [hovered, setHovered] = useState<StudioHotspotId | null>(null);

  const rigRef = useRef<THREE.Group>(null);
  const aiRef = useRef<THREE.Group>(null);
  const dbRef = useRef<THREE.Group>(null);
  const browserRef = useRef<THREE.Group>(null);
  const codeRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const satelliteARef = useRef<THREE.Mesh>(null);
  const satelliteBRef = useRef<THREE.Mesh>(null);

  const focusedId = hovered ?? activeHotspot;

  const palette = useMemo(
    () =>
      isDark
        ? {
            bg: "#141714",
            plinth: "#1A1F1A",
            plinthRim: "#3B453B",
            desk: "#222822",
            deskLeg: "#161A16",
            deskMat: "#151915",
            hardware: "#191E19",
            hardwareBevel: "#2E352E",
            screenBg: "#0D110E",
            ivory: "#EFECE2",
            sage: "#8A9682",
            sageDeep: "#56634F",
            terracotta: "#C78A70",
            terracottaDeep: "#8E5138",
            panelSurface: "#1E241E",
            panelBorder: "#394239",
            keyLight: "#F5F1E6",
            ambientLight: "#9AA692",
            sageLight: "#8A9682",
            terracottaLight: "#D68968",
          }
        : {
            bg: "#EDE9DE",
            plinth: "#E1DDD0",
            plinthRim: "#B9B4A2",
            desk: "#FAF8F2",
            deskLeg: "#424941",
            deskMat: "#DAD4C5",
            hardware: "#282D28",
            hardwareBevel: "#474F47",
            screenBg: "#1A1F1B",
            ivory: "#FAF8F2",
            sage: "#56634F",
            sageDeep: "#3E4A39",
            terracotta: "#B77B61",
            terracottaDeep: "#8A5038",
            panelSurface: "#FBFAF6",
            panelBorder: "#CBC5B4",
            keyLight: "#FFFDF6",
            ambientLight: "#F5F1E4",
            sageLight: "#77836F",
            terracottaLight: "#C78A70",
          },
    [isDark]
  );

  // Trigger single redraw on theme/focus changes when frameloop is in demand mode
  useEffect(() => {
    invalidate();
  }, [palette.bg, activeHotspot, tier, reducedMotion, invalidate]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  const handlePointerOver = (id: StudioHotspotId) => {
    return (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      setHovered(id);
      onHoverHotspot(id);
    };
  };

  const handlePointerOut = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    setHovered(null);
    onHoverHotspot(null);
  };

  const handleClick = (id: StudioHotspotId) => {
    return (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      onSelectHotspot(id);
    };
  };

  // Neural graph node positions (simplified on mobile tier to stay lightweight)
  const neuralNodes = useMemo(() => {
    if (tier === "mobile") {
      return {
        nodes: [
          { pos: [-0.24, 0.14, 0] as [number, number, number], role: "input" },
          { pos: [0, 0.28, 0.08] as [number, number, number], role: "hidden" },
          { pos: [0, -0.02, -0.06] as [number, number, number], role: "hidden" },
          { pos: [0.24, 0.12, 0] as [number, number, number], role: "output" },
        ],
        edges: [
          [0, 1],
          [0, 2],
          [1, 3],
          [2, 3],
        ] as const,
      };
    }

    return {
      nodes: [
        { pos: [-0.28, 0.22, 0.05] as [number, number, number], role: "input" },
        { pos: [-0.28, -0.08, -0.05] as [number, number, number], role: "input" },
        { pos: [0, 0.3, -0.08] as [number, number, number], role: "hidden" },
        { pos: [0, 0.06, 0.12] as [number, number, number], role: "hidden" },
        { pos: [0, -0.18, -0.04] as [number, number, number], role: "hidden" },
        { pos: [0.28, 0.16, 0.03] as [number, number, number], role: "output" },
        { pos: [0.28, -0.1, -0.03] as [number, number, number], role: "output" },
      ],
      edges: [
        [0, 2],
        [0, 3],
        [1, 3],
        [1, 4],
        [2, 5],
        [3, 5],
        [3, 6],
        [4, 6],
      ] as const,
    };
  }, [tier]);

  // Master single-loop animation & pointer/touch parallax controller
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const damp = 1 - Math.exp(-5.5 * dt);

    const touch = getTouchOffset();
    const pointerX = reducedMotion
      ? 0
      : THREE.MathUtils.clamp(state.pointer.x + touch.x, -1, 1);
    const pointerY = reducedMotion
      ? 0
      : THREE.MathUtils.clamp(state.pointer.y + touch.y, -1, 1);

    if (rigRef.current) {
      const targetRotY = -0.22 + pointerX * 0.28 + Math.sin(t * 0.28) * 0.04;
      const targetRotX = 0.06 - pointerY * 0.14;
      const targetPosX = -pointerX * (tier === "mobile" ? 0.08 : 0.16);
      const targetPosY = -0.34 - pointerY * (tier === "mobile" ? 0.04 : 0.09);

      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        damp
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        damp
      );
      rigRef.current.position.x = THREE.MathUtils.lerp(
        rigRef.current.position.x,
        targetPosX,
        damp
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        targetPosY,
        damp
      );
    }

    const animateGroup = (
      ref: React.RefObject<THREE.Group | null>,
      baseY: number,
      amp: number,
      speed: number,
      phase: number,
      id: StudioHotspotId,
      rotAmp = 0.08
    ) => {
      if (!ref.current) return;
      const targetY = baseY + Math.sin(t * speed + phase) * amp;
      const targetScale = focusedId === id ? 1.09 : 1;
      ref.current.position.y = THREE.MathUtils.lerp(
        ref.current.position.y,
        targetY,
        damp
      );
      ref.current.scale.setScalar(
        THREE.MathUtils.lerp(ref.current.scale.x, targetScale, damp)
      );
      if (!reducedMotion) {
        ref.current.rotation.y =
          Math.sin(t * (speed * 0.55) + phase) * rotAmp;
      }
    };

    animateGroup(aiRef, 1.18, 0.055, 1.05, 0.4, "ai-neural", 0.14);
    animateGroup(browserRef, 1.15, 0.05, 0.95, 1.8, "web-window", 0.1);
    animateGroup(dbRef, 0.16, 0.04, 1.15, 2.7, "database", 0.18);
    animateGroup(codeRef, 0.3, 0.045, 1.0, 4.1, "code-block", 0.16);

    if (!reducedMotion) {
      if (ringARef.current) {
        ringARef.current.rotation.z += dt * 0.22;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.z -= dt * 0.16;
      }
      if (satelliteARef.current) {
        satelliteARef.current.rotation.x += dt * 0.5;
        satelliteARef.current.rotation.y += dt * 0.65;
      }
      if (satelliteBRef.current) {
        satelliteBRef.current.rotation.y -= dt * 0.55;
        satelliteBRef.current.rotation.z += dt * 0.4;
      }
    }
  });

  const castShadows = tier === "desktop";

  return (
    <>
      <color attach="background" args={[palette.bg]} />

      {/* Balanced Studio Lighting */}
      <hemisphereLight
        args={[palette.ambientLight, palette.bg, isDark ? 0.85 : 1.15]}
      />
      <directionalLight
        position={[3.6, 5.2, 4.2]}
        intensity={isDark ? 1.45 : 1.75}
        color={palette.keyLight}
        castShadow={castShadows}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={1}
        shadow-camera-far={14}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0005}
      />
      <pointLight
        position={[-2.6, 1.9, 1.8]}
        intensity={isDark ? 2.6 : 1.25}
        distance={7}
        color={palette.sageLight}
      />
      <pointLight
        position={[2.5, 1.6, 2.1]}
        intensity={isDark ? 2.8 : 1.35}
        distance={7}
        color={palette.terracottaLight}
      />

      {/* Main Studio Diorama Rig */}
      <group ref={rigRef} position={[0, -0.34, 0]} rotation={[0.05, -0.22, 0]}>
        {/* Architectural Base Plinth */}
        <mesh position={[0, -0.58, 0]} receiveShadow={castShadows}>
          <cylinderGeometry
            args={[2.25, 2.38, 0.14, tier === "mobile" ? 32 : 48]}
          />
          <meshStandardMaterial
            color={palette.plinth}
            roughness={0.78}
            metalness={0.08}
          />
        </mesh>
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.29, 0.012, 8, tier === "mobile" ? 40 : 64]} />
          <meshStandardMaterial
            color={palette.plinthRim}
            roughness={0.45}
            metalness={0.25}
          />
        </mesh>

        {/* Orbiting Studio Rings & Satellites (positioned around pedestal and behind monitor so screen stays clear) */}
        <mesh
          ref={ringARef}
          position={[0, -0.45, 0]}
          rotation={[Math.PI * 0.5, 0, 0]}
        >
          <torusGeometry
            args={[
              tier === "mobile" ? 1.88 : 2.34,
              0.009,
              6,
              tier === "mobile" ? 40 : 64,
            ]}
          />
          <meshStandardMaterial
            color={palette.sage}
            emissive={palette.sage}
            emissiveIntensity={isDark ? 0.35 : 0.15}
            transparent
            opacity={0.58}
          />
        </mesh>

        {tier === "desktop" && (
          <mesh
            ref={ringBRef}
            position={[0, 0.66, -0.78]}
            rotation={[0.08, -0.16, 0]}
          >
            <torusGeometry args={[1.38, 0.008, 6, 56]} />
            <meshStandardMaterial
              color={palette.terracotta}
              emissive={palette.terracotta}
              emissiveIntensity={0.35}
              transparent
              opacity={0.52}
            />
          </mesh>
        )}

        {/* Small geometric satellite cubes/octahedrons */}
        <mesh
          ref={satelliteARef}
          position={
            tier === "mobile" ? [-1.36, 1.38, -0.35] : [-1.72, 1.38, -0.35]
          }
        >
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color={palette.terracotta}
            emissive={palette.terracotta}
            emissiveIntensity={0.28}
            roughness={0.32}
            metalness={0.25}
          />
        </mesh>

        {tier !== "mobile" && (
          <mesh ref={satelliteBRef} position={[1.76, 1.44, -0.2]}>
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshStandardMaterial
              color={palette.sage}
              emissive={palette.sage}
              emissiveIntensity={0.25}
              roughness={0.35}
              metalness={0.22}
            />
          </mesh>
        )}

        {/* Desk Legs & Shadow-Receiving Platform */}
        <group position={[0, -0.1, 0]}>
          {(
            [
              [-1.08, -0.22, -0.54],
              [1.08, -0.22, -0.54],
              [-1.08, -0.22, 0.54],
              [1.08, -0.22, 0.54],
            ] as const
          ).map(([lx, ly, lz], i) => (
            <mesh
              key={i}
              position={[lx, ly, lz]}
              castShadow={castShadows}
            >
              <cylinderGeometry args={[0.032, 0.024, 0.42, 10]} />
              <meshStandardMaterial
                color={palette.deskLeg}
                roughness={0.55}
                metalness={0.35}
              />
            </mesh>
          ))}

          {/* Desk Surface Slab */}
          <RoundedBox
            args={[2.46, 0.08, 1.36]}
            radius={0.025}
            smoothness={3}
            position={[0, 0, 0]}
            castShadow={castShadows}
            receiveShadow={castShadows}
          >
            <meshStandardMaterial
              color={palette.desk}
              roughness={0.52}
              metalness={0.08}
            />
          </RoundedBox>

          {/* Subtle Desk Edge Trim Strip */}
          <mesh position={[0, 0, 0.684]}>
            <boxGeometry args={[2.32, 0.018, 0.01]} />
            <meshStandardMaterial
              color={palette.terracotta}
              emissive={palette.terracotta}
              emissiveIntensity={isDark ? 0.35 : 0.15}
            />
          </mesh>

          {/* Desk Mat */}
          <RoundedBox
            args={[1.38, 0.016, 0.64]}
            radius={0.008}
            smoothness={2}
            position={[0, 0.048, 0.2]}
            receiveShadow={castShadows}
          >
            <meshStandardMaterial
              color={palette.deskMat}
              roughness={0.86}
              metalness={0.04}
            />
          </RoundedBox>
        </group>

        {/* A. MAIN WORKSTATION GROUP (Monitor, UI Screen, Keyboard, Mouse, Mug, Side Panels) */}
        <group
          onPointerOver={handlePointerOver("workstation")}
          onPointerOut={handlePointerOut}
          onClick={handleClick("workstation")}
          scale={focusedId === "workstation" ? 1.03 : 1}
        >
          {/* Monitor Stand Base & Neck */}
          <RoundedBox
            args={[0.52, 0.022, 0.32]}
            radius={0.01}
            smoothness={2}
            position={[0, -0.045, -0.26]}
            castShadow={castShadows}
          >
            <meshStandardMaterial
              color={palette.hardware}
              roughness={0.45}
              metalness={0.32}
            />
          </RoundedBox>
          <mesh
            position={[0, 0.16, -0.34]}
            rotation={[0.14, 0, 0]}
            castShadow={castShadows}
          >
            <boxGeometry args={[0.09, 0.42, 0.05]} />
            <meshStandardMaterial
              color={palette.hardwareBevel}
              roughness={0.4}
              metalness={0.38}
            />
          </mesh>

          {/* Monitor Screen Assembly */}
          <group position={[0, 0.56, -0.26]} rotation={[-0.04, 0, 0]}>
            <RoundedBox
              args={[1.48, 0.9, 0.065]}
              radius={0.025}
              smoothness={3}
              castShadow={castShadows}
            >
              <meshStandardMaterial
                color={palette.hardware}
                roughness={0.42}
                metalness={0.3}
              />
            </RoundedBox>

            {/* Recessed Screen Glass */}
            <mesh position={[0, 0, 0.035]}>
              <planeGeometry args={[1.37, 0.79]} />
              <meshStandardMaterial
                color={palette.screenBg}
                emissive={isDark ? "#131914" : "#151A16"}
                emissiveIntensity={0.45}
                roughness={0.22}
                metalness={0.12}
              />
            </mesh>

            {/* Simplified Developer Workspace UI Relief Inside Screen */}
            {/* Top Toolbar Bar */}
            <mesh position={[0, 0.345, 0.04]}>
              <boxGeometry args={[1.31, 0.055, 0.008]} />
              <meshStandardMaterial color={palette.hardwareBevel} roughness={0.4} />
            </mesh>
            {/* Window Status Dots */}
            <mesh position={[-0.59, 0.345, 0.046]}>
              <sphereGeometry args={[0.014, 10, 10]} />
              <meshStandardMaterial
                color={palette.terracotta}
                emissive={palette.terracotta}
                emissiveIntensity={0.85}
              />
            </mesh>
            <mesh position={[-0.54, 0.345, 0.046]}>
              <sphereGeometry args={[0.014, 10, 10]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={0.8}
              />
            </mesh>

            {/* Left Workspace Sidebar */}
            <mesh position={[-0.48, -0.04, 0.039]}>
              <boxGeometry args={[0.31, 0.67, 0.008]} />
              <meshStandardMaterial color="#1E251F" roughness={0.55} />
            </mesh>
            <mesh position={[-0.48, 0.2, 0.045]}>
              <boxGeometry args={[0.21, 0.03, 0.006]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={0.65}
              />
            </mesh>
            <mesh position={[-0.5, 0.12, 0.045]}>
              <boxGeometry args={[0.17, 0.025, 0.006]} />
              <meshStandardMaterial color={palette.ivory} emissive={palette.ivory} emissiveIntensity={0.25} />
            </mesh>
            <mesh position={[-0.48, 0.04, 0.045]}>
              <boxGeometry args={[0.21, 0.025, 0.006]} />
              <meshStandardMaterial color={palette.terracotta} emissive={palette.terracotta} emissiveIntensity={0.65} />
            </mesh>

            {/* Stylized Code Lines in Main Viewport */}
            {[
              { y: 0.22, w: 0.56, x: -0.02, c: palette.ivory, e: 0.32 },
              { y: 0.14, w: 0.42, x: -0.06, c: palette.sage, e: 0.72 },
              { y: 0.06, w: 0.64, x: 0.02, c: palette.terracotta, e: 0.72 },
              { y: -0.02, w: 0.48, x: -0.04, c: palette.ivory, e: 0.26 },
              { y: -0.1, w: 0.36, x: -0.1, c: palette.sage, e: 0.62 },
            ].map((line, idx) => (
              <mesh key={idx} position={[line.x, line.y, 0.044]}>
                <boxGeometry args={[line.w, 0.028, 0.006]} />
                <meshStandardMaterial
                  color={line.c}
                  emissive={line.c}
                  emissiveIntensity={
                    focusedId === "workstation" ? line.e * 1.4 : line.e
                  }
                />
              </mesh>
            ))}

            {/* Bottom AI / Analytics Mini Bars Inside Monitor */}
            {[-0.14, -0.02, 0.1, 0.22, 0.34].map((bx, i) => {
              const barH = [0.09, 0.15, 0.11, 0.18, 0.13][i];
              const isWarm = i === 1 || i === 3;
              const col = isWarm ? palette.terracotta : palette.sage;
              return (
                <mesh
                  key={bx}
                  position={[bx + 0.15, -0.29 + barH / 2, 0.044]}
                >
                  <boxGeometry args={[0.065, barH, 0.008]} />
                  <meshStandardMaterial
                    color={col}
                    emissive={col}
                    emissiveIntensity={focusedId === "workstation" ? 0.95 : 0.65}
                  />
                </mesh>
              );
            })}

            {/* Side Monitor Accent Panel Left (Web UI Card) */}
            {tier !== "mobile" && (
              <group position={[-0.96, 0.04, 0.14]} rotation={[0, 0.26, 0]}>
                <RoundedBox args={[0.38, 0.46, 0.025]} radius={0.012} smoothness={2}>
                  <meshStandardMaterial
                    color={palette.panelSurface}
                    roughness={0.45}
                  />
                </RoundedBox>
                <mesh position={[0, 0.16, 0.015]}>
                  <boxGeometry args={[0.28, 0.032, 0.006]} />
                  <meshStandardMaterial
                    color={palette.terracotta}
                    emissive={palette.terracotta}
                    emissiveIntensity={0.5}
                  />
                </mesh>
                <mesh position={[0, 0.06, 0.015]}>
                  <boxGeometry args={[0.28, 0.09, 0.006]} />
                  <meshStandardMaterial
                    color={palette.sage}
                    emissive={palette.sage}
                    emissiveIntensity={0.35}
                  />
                </mesh>
                <mesh position={[-0.03, -0.09, 0.015]}>
                  <boxGeometry args={[0.22, 0.026, 0.006]} />
                  <meshStandardMaterial color={palette.panelBorder} />
                </mesh>
              </group>
            )}

            {/* Side Monitor Accent Panel Right (AI Signal Card) */}
            {tier !== "mobile" && (
              <group position={[0.96, 0.08, 0.12]} rotation={[0, -0.26, 0]}>
                <RoundedBox args={[0.36, 0.4, 0.025]} radius={0.012} smoothness={2}>
                  <meshStandardMaterial
                    color={palette.panelSurface}
                    roughness={0.45}
                  />
                </RoundedBox>
                <mesh position={[-0.09, 0.11, 0.016]}>
                  <sphereGeometry args={[0.024, 12, 12]} />
                  <meshStandardMaterial
                    color={palette.sage}
                    emissive={palette.sage}
                    emissiveIntensity={0.75}
                  />
                </mesh>
                <mesh position={[0.03, 0.11, 0.016]}>
                  <boxGeometry args={[0.16, 0.024, 0.006]} />
                  <meshStandardMaterial color={palette.panelBorder} />
                </mesh>
                <mesh position={[0, -0.03, 0.016]}>
                  <boxGeometry args={[0.26, 0.11, 0.006]} />
                  <meshStandardMaterial
                    color={palette.terracotta}
                    emissive={palette.terracotta}
                    emissiveIntensity={0.42}
                  />
                </mesh>
              </group>
            )}
          </group>

          {/* Mechanical Keyboard Assembly */}
          <group position={[-0.12, -0.026, 0.22]} rotation={[0.06, 0, 0]}>
            <RoundedBox
              args={[0.78, 0.026, 0.28]}
              radius={0.01}
              smoothness={2}
              castShadow={castShadows}
            >
              <meshStandardMaterial
                color={palette.hardware}
                roughness={0.48}
                metalness={0.22}
              />
            </RoundedBox>
            {/* Stylized Keycap Rows */}
            {[-0.08, -0.025, 0.03, 0.085].map((rz, rowIdx) => (
              <mesh key={rz} position={[0, 0.017, rz]}>
                <boxGeometry
                  args={[rowIdx === 3 ? 0.48 : 0.7, 0.012, 0.038]}
                />
                <meshStandardMaterial
                  color={isDark ? "#2C332C" : "#EAE6DC"}
                  roughness={0.62}
                />
              </mesh>
            ))}
            {/* Accent Esc & Enter Keycaps */}
            <mesh position={[-0.32, 0.02, -0.08]}>
              <boxGeometry args={[0.048, 0.015, 0.038]} />
              <meshStandardMaterial
                color={palette.terracotta}
                emissive={palette.terracotta}
                emissiveIntensity={0.4}
              />
            </mesh>
            <mesh position={[0.3, 0.02, 0.03]}>
              <boxGeometry args={[0.075, 0.015, 0.038]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={0.35}
              />
            </mesh>
          </group>

          {/* Mouse */}
          <RoundedBox
            args={[0.13, 0.028, 0.21]}
            radius={0.014}
            smoothness={2}
            position={[0.45, -0.024, 0.24]}
            castShadow={castShadows}
          >
            <meshStandardMaterial
              color={palette.hardware}
              roughness={0.42}
              metalness={0.2}
            />
          </RoundedBox>

          {/* Studio Ceramic Cup / Planter Accent */}
          <group position={[-0.86, 0.02, -0.26]}>
            <mesh castShadow={castShadows}>
              <cylinderGeometry args={[0.085, 0.075, 0.16, 18]} />
              <meshStandardMaterial
                color={palette.sage}
                roughness={0.55}
              />
            </mesh>
            <mesh position={[0, 0.085, 0]}>
              <cylinderGeometry args={[0.072, 0.072, 0.012, 16]} />
              <meshStandardMaterial color={palette.terracotta} roughness={0.65} />
            </mesh>
          </group>
        </group>

        {/* B1. FLOATING OBJECT: NEURAL NETWORK NODE STRUCTURE (AI Applications) */}
        <group
          ref={aiRef}
          position={
            tier === "mobile" ? [-1.02, 1.18, -0.05] : [-1.36, 1.18, -0.05]
          }
          onPointerOver={handlePointerOver("ai-neural")}
          onPointerOut={handlePointerOut}
          onClick={handleClick("ai-neural")}
        >
          {neuralNodes.edges.map(([fromIdx, toIdx], edgeIdx) => (
            <NeuralLink
              key={edgeIdx}
              start={neuralNodes.nodes[fromIdx].pos}
              end={neuralNodes.nodes[toIdx].pos}
              color={edgeIdx % 2 === 0 ? palette.terracotta : palette.sage}
              opacity={focusedId === "ai-neural" ? 0.98 : 0.72}
            />
          ))}

          {neuralNodes.nodes.map((node, nodeIdx) => {
            const nodeColor =
              node.role === "input"
                ? palette.terracotta
                : node.role === "output"
                ? palette.sage
                : palette.ivory;
            return (
              <mesh key={nodeIdx} position={node.pos}>
                <sphereGeometry
                  args={[node.role === "hidden" ? 0.048 : 0.056, 16, 16]}
                />
                <meshStandardMaterial
                  color={nodeColor}
                  emissive={nodeColor}
                  emissiveIntensity={
                    focusedId === "ai-neural" ? 0.95 : 0.55
                  }
                  roughness={0.28}
                  metalness={0.18}
                />
              </mesh>
            );
          })}
        </group>

        {/* B2. FLOATING OBJECT: BROWSER WINDOWS (Web Development) */}
        <group
          ref={browserRef}
          position={
            tier === "mobile" ? [1.02, 1.14, -0.04] : [1.38, 1.15, -0.04]
          }
          onPointerOver={handlePointerOver("web-window")}
          onPointerOut={handlePointerOut}
          onClick={handleClick("web-window")}
        >
          {/* Back Layered Browser Pane */}
          {tier !== "mobile" && (
            <group position={[0.14, 0.14, -0.14]} rotation={[0.04, -0.22, -0.04]}>
              <RoundedBox args={[0.56, 0.38, 0.022]} radius={0.012} smoothness={2}>
                <meshStandardMaterial
                  color={palette.panelSurface}
                  roughness={0.5}
                />
              </RoundedBox>
              <mesh position={[0, 0.14, 0.014]}>
                <boxGeometry args={[0.5, 0.042, 0.006]} />
                <meshStandardMaterial color={palette.sage} />
              </mesh>
            </group>
          )}

          {/* Front Active Browser Pane */}
          <group rotation={[0.05, -0.25, 0]}>
            <RoundedBox args={[0.62, 0.42, 0.026]} radius={0.014} smoothness={2}>
              <meshStandardMaterial
                color={palette.panelSurface}
                emissive={palette.sageDeep}
                emissiveIntensity={focusedId === "web-window" ? 0.25 : 0.05}
                roughness={0.4}
              />
            </RoundedBox>
            {/* Header Bar */}
            <mesh position={[0, 0.155, 0.016]}>
              <boxGeometry args={[0.56, 0.052, 0.006]} />
              <meshStandardMaterial color={palette.hardwareBevel} />
            </mesh>
            {/* Header Dots */}
            <mesh position={[-0.22, 0.155, 0.022]}>
              <sphereGeometry args={[0.014, 8, 8]} />
              <meshStandardMaterial
                color={palette.terracotta}
                emissive={palette.terracotta}
                emissiveIntensity={0.85}
              />
            </mesh>
            <mesh position={[-0.17, 0.155, 0.022]}>
              <sphereGeometry args={[0.014, 8, 8]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={0.85}
              />
            </mesh>
            {/* Hero Block & Columns inside browser wireframe */}
            <mesh position={[-0.1, 0.02, 0.017]}>
              <boxGeometry args={[0.34, 0.12, 0.008]} />
              <meshStandardMaterial
                color={palette.terracotta}
                emissive={palette.terracotta}
                emissiveIntensity={focusedId === "web-window" ? 0.65 : 0.32}
              />
            </mesh>
            <mesh position={[0.16, 0.02, 0.017]}>
              <boxGeometry args={[0.14, 0.12, 0.008]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={0.38}
              />
            </mesh>
            <mesh position={[0, -0.11, 0.017]}>
              <boxGeometry args={[0.52, 0.06, 0.006]} />
              <meshStandardMaterial color={palette.panelBorder} />
            </mesh>
          </group>
        </group>

        {/* B3. FLOATING OBJECT: 3D DATABASE CYLINDER (MySQL / PostgreSQL / Oracle) */}
        <group
          ref={dbRef}
          position={
            tier === "mobile" ? [1.06, 0.16, 0.34] : [1.46, 0.16, 0.34]
          }
          onPointerOver={handlePointerOver("database")}
          onPointerOut={handlePointerOut}
          onClick={handleClick("database")}
        >
          {/* Central Spine */}
          <mesh>
            <cylinderGeometry args={[0.09, 0.09, 0.44, 14]} />
            <meshStandardMaterial
              color={palette.terracotta}
              emissive={palette.terracotta}
              emissiveIntensity={focusedId === "database" ? 0.65 : 0.25}
              roughness={0.35}
            />
          </mesh>

          {[-0.16, 0, 0.16].map((dy, idx) => (
            <group key={dy} position={[0, dy, 0]}>
              <mesh castShadow={castShadows}>
                <cylinderGeometry args={[0.25, 0.25, 0.1, 24]} />
                <meshStandardMaterial
                  color={idx === 1 ? palette.panelSurface : palette.hardware}
                  roughness={0.38}
                  metalness={0.28}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.038, 0]}>
                <torusGeometry args={[0.246, 0.009, 6, 24]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? palette.sage : palette.terracotta}
                  emissive={idx % 2 === 0 ? palette.sage : palette.terracotta}
                  emissiveIntensity={focusedId === "database" ? 1.1 : 0.6}
                />
              </mesh>
              {/* Status LED tick on front face */}
              <mesh position={[0, 0, 0.254]}>
                <boxGeometry args={[0.055, 0.022, 0.012]} />
                <meshStandardMaterial
                  color={idx === 1 ? palette.terracotta : palette.sage}
                  emissive={idx === 1 ? palette.terracotta : palette.sage}
                  emissiveIntensity={focusedId === "database" ? 1.3 : 0.85}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* B4. FLOATING OBJECT: CODE SYMBOL OBJECTS (`< / >`) */}
        <group
          ref={codeRef}
          position={
            tier === "mobile" ? [-1.06, 0.3, 0.36] : [-1.46, 0.3, 0.38]
          }
          onPointerOver={handlePointerOver("code-block")}
          onPointerOut={handlePointerOut}
          onClick={handleClick("code-block")}
        >
          {/* Backing subtle hexagonal prism tile */}
          <RoundedBox args={[0.56, 0.36, 0.04]} radius={0.014} smoothness={2}>
            <meshStandardMaterial
              color={palette.panelSurface}
              roughness={0.44}
              metalness={0.18}
            />
          </RoundedBox>

          {/* Left Chevron `<` */}
          <group position={[-0.14, 0, 0.032]}>
            <mesh position={[0, 0.038, 0]} rotation={[0, 0, 0.65]}>
              <boxGeometry args={[0.11, 0.026, 0.022]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={focusedId === "code-block" ? 1 : 0.55}
              />
            </mesh>
            <mesh position={[0, -0.038, 0]} rotation={[0, 0, -0.65]}>
              <boxGeometry args={[0.11, 0.026, 0.022]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={focusedId === "code-block" ? 1 : 0.55}
              />
            </mesh>
          </group>

          {/* Center Slash `/` */}
          <mesh position={[0, 0, 0.034]} rotation={[0, 0, -0.28]}>
            <boxGeometry args={[0.026, 0.21, 0.024]} />
            <meshStandardMaterial
              color={palette.terracotta}
              emissive={palette.terracotta}
              emissiveIntensity={focusedId === "code-block" ? 1.15 : 0.7}
            />
          </mesh>

          {/* Right Chevron `>` */}
          <group position={[0.14, 0, 0.032]}>
            <mesh position={[0, 0.038, 0]} rotation={[0, 0, -0.65]}>
              <boxGeometry args={[0.11, 0.026, 0.022]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={focusedId === "code-block" ? 1 : 0.55}
              />
            </mesh>
            <mesh position={[0, -0.038, 0]} rotation={[0, 0, 0.65]}>
              <boxGeometry args={[0.11, 0.026, 0.022]} />
              <meshStandardMaterial
                color={palette.sage}
                emissive={palette.sage}
                emissiveIntensity={focusedId === "code-block" ? 1 : 0.55}
              />
            </mesh>
          </group>

          {/* Subtle Companion `{ }` Curly-Brace Accent Cube Block Above */}
          {tier !== "mobile" && (
            <group position={[0.16, 0.25, -0.04]} rotation={[0, 0.18, 0]}>
              <RoundedBox args={[0.24, 0.16, 0.04]} radius={0.01} smoothness={2}>
                <meshStandardMaterial color={palette.hardware} roughness={0.45} />
              </RoundedBox>
              <mesh position={[-0.055, 0, 0.026]}>
                <boxGeometry args={[0.024, 0.1, 0.016]} />
                <meshStandardMaterial
                  color={palette.ivory}
                  emissive={palette.ivory}
                  emissiveIntensity={0.45}
                />
              </mesh>
              <mesh position={[0.055, 0, 0.026]}>
                <boxGeometry args={[0.024, 0.1, 0.016]} />
                <meshStandardMaterial
                  color={palette.ivory}
                  emissive={palette.ivory}
                  emissiveIntensity={0.45}
                />
              </mesh>
            </group>
          )}
        </group>
      </group>
    </>
  );
}
