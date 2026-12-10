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
  enteringDoor: DomainDoorId | null;
  touchOffset: () => { x: number; y: number };
  onHoverDoor: (id: DomainDoorId | null) => void;
  onSelectDoor: (id: DomainDoorId) => void;
  onEnterComplete: (id: DomainDoorId) => void;
}

const DOOR_POSITIONS_X: Record<DomainDoorId, number> = {
  "build-lab": -2.28,
  "ai-lab": -0.76,
  "experience-lab": 0.76,
  "creative-corner": 2.28,
};

/**
 * Architectural gallery corridor matched to warm gallery plaster / obsidian umber tones
 * with arched portals opening into real 3D studio interiors and walk-through camera transitions.
 */
export function PortfolioWorld({
  isDark,
  tier,
  reducedMotion,
  hoveredDoor,
  enteringDoor,
  touchOffset,
  onHoverDoor,
  onSelectDoor,
  onEnterComplete,
}: PortfolioWorldProps) {
  const { invalidate } = useThree();
  const cameraTargetRef = useRef(new THREE.Vector3(0, 1.18, 0));

  const transitionRef = useRef<{
    doorId: DomainDoorId | null;
    elapsed: number;
    completed: boolean;
  }>({
    doorId: null,
    elapsed: 0,
    completed: false,
  });

  useEffect(() => {
    if (enteringDoor !== transitionRef.current.doorId) {
      transitionRef.current = {
        doorId: enteringDoor,
        elapsed: 0,
        completed: false,
      };
    }
  }, [enteringDoor]);

  const wallPalette = useMemo(
    () =>
      isDark
        ? {
            bg: "#1F1C1C",
            plasterWall: "#262222",
            frieze: "#2C2727",
            baseboard: "#332D2D",
            floor: "#171515",
            hemisphereSky: "#B5A8A8",
            hemisphereGround: "#121010",
            keyColor: "#F6ECE6",
          }
        : {
            bg: "#DAD4CF",
            plasterWall: "#E4DFDB",
            frieze: "#ECE8E4",
            baseboard: "#EAE6E2",
            floor: "#D8D1CB",
            hemisphereSky: "#FFFDF9",
            hemisphereGround: "#CBC3BC",
            keyColor: "#FFF9F2",
          },
    [isDark]
  );

  useEffect(() => {
    invalidate();
  }, [isDark, hoveredDoor, enteringDoor, tier, reducedMotion, invalidate]);

  useEffect(() => {
    document.body.style.cursor = hoveredDoor && !enteringDoor ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredDoor, enteringDoor]);

  // Camera idle glide + staged door-open and physical walk-through sequence
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const touch = touchOffset();

    const px = reducedMotion
      ? 0
      : THREE.MathUtils.clamp(state.pointer.x + touch.x, -1, 1);
    const py = reducedMotion
      ? 0
      : THREE.MathUtils.clamp(state.pointer.y + touch.y, -1, 1);

    const idleZ = tier === "tablet" ? 7.35 : tier === "mobile" ? 8.2 : 6.1;

    if (enteringDoor) {
      const tr = transitionRef.current;
      tr.elapsed += dt;

      const targetDoorX = DOOR_POSITIONS_X[enteringDoor];
      const totalDuration = reducedMotion ? 0.24 : 1.1;
      const t = Math.min(1, tr.elapsed / totalDuration);

      const moveProgress = THREE.MathUtils.smoothstep(t, 0.14, 1);
      const alignDamp = reducedMotion ? 1 : 1 - Math.exp(-9 * dt);

      const destCamX = targetDoorX;
      const destCamY = THREE.MathUtils.lerp(1.28, 1.18, moveProgress);
      const destCamZ = THREE.MathUtils.lerp(idleZ, -1.6, moveProgress);

      state.camera.position.x = THREE.MathUtils.lerp(
        state.camera.position.x,
        destCamX,
        alignDamp
      );
      state.camera.position.y = THREE.MathUtils.lerp(
        state.camera.position.y,
        destCamY,
        alignDamp
      );
      state.camera.position.z = destCamZ;

      cameraTargetRef.current.x = THREE.MathUtils.lerp(
        cameraTargetRef.current.x,
        targetDoorX,
        alignDamp
      );
      cameraTargetRef.current.y = THREE.MathUtils.lerp(
        cameraTargetRef.current.y,
        1.14,
        alignDamp
      );
      cameraTargetRef.current.z = THREE.MathUtils.lerp(0, -3.4, moveProgress);

      state.camera.lookAt(cameraTargetRef.current);

      if (t >= 0.94 && !tr.completed) {
        tr.completed = true;
        onEnterComplete(enteringDoor);
      }
      return;
    }

    const damp = reducedMotion ? 1 : 1 - Math.exp(-4.5 * dt);
    const hoverShiftX = hoveredDoor ? DOOR_POSITIONS_X[hoveredDoor] * 0.14 : 0;

    const destCamX = px * 0.22 + hoverShiftX;
    const destCamY = 1.3 + py * 0.08;
    const destCamZ = hoveredDoor ? idleZ - 0.18 : idleZ;
    const lookX = px * 0.08 + hoverShiftX * 0.55;
    const lookY = 1.15 + py * 0.04;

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
    cameraTargetRef.current.z = THREE.MathUtils.lerp(
      cameraTargetRef.current.z,
      0,
      damp
    );

    state.camera.lookAt(cameraTargetRef.current);
  });

  const castShadows = tier === "desktop";

  // Extruded architectural plaster wall with curved arched portals cleanly carved through
  const archedFacadeGeometry = useMemo(() => {
    const wall = new THREE.Shape();
    const archR = 0.56;
    const springY = 1.64;
    const doorCenters = [
      DOOR_POSITIONS_X["build-lab"],
      DOOR_POSITIONS_X["ai-lab"],
      DOOR_POSITIONS_X["experience-lab"],
      DOOR_POSITIONS_X["creative-corner"],
    ];

    wall.moveTo(-6.2, 0);
    for (const cx of doorCenters) {
      wall.lineTo(cx - archR, 0);
      wall.lineTo(cx - archR, springY);
      wall.absarc(cx, springY, archR, Math.PI, 0, true);
      wall.lineTo(cx + archR, 0);
    }
    wall.lineTo(6.2, 0);
    wall.lineTo(6.2, 2.42);
    wall.lineTo(-6.2, 2.42);
    wall.closePath();

    return new THREE.ExtrudeGeometry(wall, {
      depth: 0.16,
      bevelEnabled: false,
      curveSegments: 24,
    });
  }, []);

  useEffect(() => {
    return () => {
      archedFacadeGeometry.dispose();
    };
  }, [archedFacadeGeometry]);

  return (
    <>
      <color attach="background" args={[wallPalette.bg]} />
      <fog attach="fog" args={[wallPalette.bg, 9.5, 22]} />

      <hemisphereLight
        args={[
          wallPalette.hemisphereSky,
          wallPalette.hemisphereGround,
          isDark ? 0.9 : 1.18,
        ]}
      />
      <directionalLight
        position={[2.8, 5.8, 5.8]}
        intensity={isDark ? 1.15 : 1.48}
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
        position={[-2.4, 2.4, 3.0]}
        intensity={isDark ? 0.95 : 0.55}
        color="#E8D6D2"
        distance={9}
      />
      <pointLight
        position={[2.4, 2.4, 3.0]}
        intensity={isDark ? 0.95 : 0.55}
        color="#F0E6DC"
        distance={9}
      />

      {/* Gallery Floor extending continuously behind threshold & corridor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 1.3]}
        receiveShadow={castShadows}
      >
        <planeGeometry args={[16, 12]} />
        <meshStandardMaterial
          color={wallPalette.floor}
          roughness={0.86}
          metalness={0.04}
        />
      </mesh>

      {/* Architectural Baseboard Strip along Wall Threshold */}
      <mesh position={[0, 0.06, 0.08]}>
        <boxGeometry args={[12.4, 0.12, 0.04]} />
        <meshStandardMaterial color={wallPalette.baseboard} roughness={0.72} />
      </mesh>

      {/* Arched Architectural Plaster Wall Facade Framing All Four Portals */}
      <mesh
        geometry={archedFacadeGeometry}
        position={[0, 0, -0.1]}
        receiveShadow={castShadows}
      >
        <meshStandardMaterial color={wallPalette.plasterWall} roughness={0.88} />
      </mesh>

      {/* Upper Wall Lintel Above Arched Gallery */}
      <mesh position={[0, 3.04, -0.02]} receiveShadow={castShadows}>
        <boxGeometry args={[12.4, 1.24, 0.18]} />
        <meshStandardMaterial color={wallPalette.plasterWall} roughness={0.88} />
      </mesh>
      <mesh position={[0, 2.4, 0.04]}>
        <boxGeometry args={[12.4, 0.1, 0.22]} />
        <meshStandardMaterial color={wallPalette.frieze} roughness={0.72} />
      </mesh>

      {/* Far Enclosure Wall behind all Studio Rooms */}
      <mesh position={[0, 1.6, -3.72]}>
        <boxGeometry args={[12.4, 3.8, 0.14]} />
        <meshStandardMaterial color={wallPalette.plasterWall} roughness={0.95} />
      </mesh>

      {/* Four Interactive Arched Doors + 3D Studio Interiors */}
      {DOMAIN_DOORS.map((door) => (
        <DomainDoor
          key={door.id}
          door={door}
          position={[DOOR_POSITIONS_X[door.id], 0, 0]}
          isDark={isDark}
          isHovered={hoveredDoor === door.id}
          isAnyHovered={Boolean(hoveredDoor)}
          isOpen={enteringDoor === door.id}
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
