"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { DOMAIN_DOORS, type DomainDoorId } from "@/data/portfolio";
import { DomainDoor } from "./DomainDoor";

export type WorldRenderTier = "desktop" | "tablet" | "mobile";

interface PortfolioWorldProps {
  isDark: boolean;
  tier: WorldRenderTier;
  reducedMotion: boolean;
  hoveredDoor: DomainDoorId | null;
  selectedDoor: DomainDoorId | null;
  touchOffset: () => { x: number; y: number };
  onHoverDoor: (id: DomainDoorId | null) => void;
  onSelectDoor: (id: DomainDoorId) => void;
}

const DOOR_POSITIONS_X: Record<DomainDoorId, number> = {
  "build-lab": -2.28,
  "ai-lab": -0.76,
  "experience-lab": 0.76,
  "creative-corner": 2.28,
};

/**
 * Architectural gallery wall uniting the four domain doorways with soft sunlit oat shadows and camera glide.
 */
export function PortfolioWorld({
  isDark,
  tier,
  reducedMotion,
  hoveredDoor,
  selectedDoor,
  touchOffset,
  onHoverDoor,
  onSelectDoor,
}: PortfolioWorldProps) {
  const { invalidate } = useThree();
  const cameraTargetRef = useRef(new THREE.Vector3(0, 1.18, 0));

  const wallPalette = useMemo(
    () =>
      isDark
        ? {
            bg: "#0F1F1E",
            plasterWall: "#152928",
            frieze: "#1B3331",
            baseboard: "#1F3937",
            floor: "#112221",
            hemisphereSky: "#9EB0A8",
            hemisphereGround: "#0F1F1E",
            keyColor: "#FFEED4",
          }
        : {
            bg: "#ECE1CF",
            plasterWall: "#F5ECE0",
            frieze: "#FAF4EA",
            baseboard: "#DFCEB6",
            floor: "#E6D7C1",
            hemisphereSky: "#FFFDF8",
            hemisphereGround: "#DFCEB6",
            keyColor: "#FFF5E2",
          },
    [isDark]
  );

  useEffect(() => {
    invalidate();
  }, [isDark, hoveredDoor, selectedDoor, tier, reducedMotion, invalidate]);

  useEffect(() => {
    document.body.style.cursor = hoveredDoor ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredDoor]);

  // Master camera glide + gentle cursor parallax controller
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = reducedMotion ? 1 : 1 - Math.exp(-4.5 * dt);
    const touch = touchOffset();

    const px = reducedMotion
      ? 0
      : THREE.MathUtils.clamp(state.pointer.x + touch.x, -1, 1);
    const py = reducedMotion
      ? 0
      : THREE.MathUtils.clamp(state.pointer.y + touch.y, -1, 1);

    let destCamX = px * 0.24;
    let destCamY = 1.32 + py * 0.09;
    let destCamZ = tier === "tablet" ? 7.35 : tier === "mobile" ? 8.2 : 6.1;
    let lookX = px * 0.08;
    const lookY = 1.16 + py * 0.04;

    if (selectedDoor) {
      const targetDoorX = DOOR_POSITIONS_X[selectedDoor];
      destCamX = targetDoorX * 0.78 + px * 0.1;
      destCamY = 1.24 + py * 0.06;
      destCamZ = tier === "tablet" ? 4.4 : 3.7;
      lookX = targetDoorX * 0.94;
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      destCamX,
      damp
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      destCamY,
      damp
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      destCamZ,
      damp
    );

    cameraTargetRef.current.x = THREE.MathUtils.lerp(
      cameraTargetRef.current.x,
      lookX,
      damp
    );
    cameraTargetRef.current.y = THREE.MathUtils.lerp(
      cameraTargetRef.current.y,
      lookY,
      damp
    );
    cameraTargetRef.current.z = 0;

    state.camera.lookAt(cameraTargetRef.current);
  });

  const castShadows = tier === "desktop";

  // Wall pier x-coordinates strictly BETWEEN the four doorways so each arch has real interior depth!
  const wallPiers: { x: number; w: number }[] = [
    { x: -4.4, w: 3.16 },
    { x: -1.52, w: 0.48 },
    { x: 0, w: 0.48 },
    { x: 1.52, w: 0.48 },
    { x: 4.4, w: 3.16 },
  ];

  return (
    <>
      <color attach="background" args={[wallPalette.bg]} />
      <fog attach="fog" args={[wallPalette.bg, 8.5, 19]} />

      {/* Warm Gallery Atrium Illumination */}
      <hemisphereLight
        args={[
          wallPalette.hemisphereSky,
          wallPalette.hemisphereGround,
          isDark ? 0.8 : 1.15,
        ]}
      />
      <directionalLight
        position={[3.2, 5.8, 5.4]}
        intensity={isDark ? 1.15 : 1.5}
        color={wallPalette.keyColor}
        castShadow={castShadows}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-1}
        shadow-bias={-0.0005}
      />
      <pointLight
        position={[-2.8, 2.2, 2.8]}
        intensity={isDark ? 1.1 : 0.7}
        color="#CC735B"
        distance={8}
      />
      <pointLight
        position={[2.8, 2.2, 2.8]}
        intensity={isDark ? 1.1 : 0.7}
        color="#D5A64D"
        distance={8}
      />

      {/* Gallery Floor Catching Door Shadows */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 1.5]}
        receiveShadow={castShadows}
      >
        <planeGeometry args={[16, 10]} />
        <meshStandardMaterial
          color={wallPalette.floor}
          roughness={0.86}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle Architectural Floor Border Strip Along Threshold Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0.52]}>
        <planeGeometry args={[8.4, 0.06]} />
        <meshStandardMaterial color={wallPalette.baseboard} roughness={0.7} />
      </mesh>

      {/* Architectural Plaster Wall Piers Between Doorways */}
      {wallPiers.map((pier, idx) => (
        <mesh
          key={idx}
          position={[pier.x, 1.45, -0.02]}
          receiveShadow={castShadows}
        >
          <boxGeometry args={[pier.w, 2.9, 0.16]} />
          <meshStandardMaterial color={wallPalette.plasterWall} roughness={0.88} />
        </mesh>
      ))}

      {/* Upper Architectural Lintel Wall Header Above All Arches */}
      <mesh position={[0, 2.98, -0.02]} receiveShadow={castShadows}>
        <boxGeometry args={[12.2, 1.35, 0.18]} />
        <meshStandardMaterial color={wallPalette.plasterWall} roughness={0.88} />
      </mesh>
      <mesh position={[0, 2.34, 0.04]}>
        <boxGeometry args={[12.2, 0.1, 0.22]} />
        <meshStandardMaterial color={wallPalette.frieze} roughness={0.72} />
      </mesh>

      {/* Back Enclosure Wall behind Sanctuary Alcoves */}
      <mesh position={[0, 1.6, -0.58]}>
        <boxGeometry args={[12.2, 3.8, 0.14]} />
        <meshStandardMaterial color={wallPalette.plasterWall} roughness={0.95} />
      </mesh>

      {/* Four Distinct Interactive Architectural Doors */}
      {DOMAIN_DOORS.map((door) => (
        <DomainDoor
          key={door.id}
          door={door}
          position={[DOOR_POSITIONS_X[door.id], 0, 0]}
          isDark={isDark}
          isHovered={hoveredDoor === door.id}
          isOpen={selectedDoor === door.id}
          simplified={tier !== "desktop"}
          reducedMotion={reducedMotion}
          castShadows={castShadows}
          onHoverChange={onHoverDoor}
          onSelect={onSelectDoor}
        />
      ))}
    </>
  );
}
