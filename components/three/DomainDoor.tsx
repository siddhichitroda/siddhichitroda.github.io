"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { DomainDoorData, DomainDoorId } from "@/data/portfolio";

interface DomainDoorProps {
  door: DomainDoorData;
  position: [number, number, number];
  isDark: boolean;
  isHovered: boolean;
  isOpen: boolean;
  simplified: boolean;
  reducedMotion: boolean;
  castShadows: boolean;
  onHoverChange: (id: DomainDoorId | null) => void;
  onSelect: (id: DomainDoorId) => void;
}

/**
 * Procedural 3D architectural arched doorway backed by a full enclosed studio interior.
 * Clicking or hovering swings the hinged carved woodwork inward so the camera can glide through.
 */
export function DomainDoor({
  door,
  position,
  isDark,
  isHovered,
  isOpen,
  simplified,
  reducedMotion,
  castShadows,
  onHoverChange,
  onSelect,
}: DomainDoorProps) {
  const doorPivotRef = useRef<THREE.Group>(null);
  const handleRef = useRef<THREE.Group>(null);
  const roomLightRef = useRef<THREE.PointLight>(null);
  const aiCoreRef = useRef<THREE.Group>(null);
  const lensRef = useRef<THREE.Mesh>(null);

  const colors = useMemo(() => {
    const leafMap: Record<DomainDoorId, string> = {
      "build-lab": isDark ? "#1C4948" : "#183B3A",
      "ai-lab": isDark ? "#B88C3B" : "#D5A64D",
      "experience-lab": isDark ? "#BA624B" : "#CC735B",
      "creative-corner": isDark ? "#7F906C" : "#9AA985",
    };

    const trimMap: Record<DomainDoorId, string> = {
      "build-lab": "#9AA985",
      "ai-lab": "#F1E7D8",
      "experience-lab": "#F1E7D8",
      "creative-corner": "#183B3A",
    };

    const roomWallMap: Record<DomainDoorId, string> = {
      "build-lab": isDark ? "#112928" : "#DFECE8",
      "ai-lab": isDark ? "#1E2219" : "#EFE6D0",
      "experience-lab": isDark ? "#251E1D" : "#F3E3DD",
      "creative-corner": isDark ? "#19261F" : "#E5ECDC",
    };

    const roomFloorMap: Record<DomainDoorId, string> = {
      "build-lab": isDark ? "#0D201F" : "#C9DAD5",
      "ai-lab": isDark ? "#171A13" : "#DDD1B5",
      "experience-lab": isDark ? "#1D1615" : "#E3CDC5",
      "creative-corner": isDark ? "#131D18" : "#D2DEC6",
    };

    return {
      leaf: leafMap[door.id],
      trim: trimMap[door.id],
      roomWall: roomWallMap[door.id],
      roomFloor: roomFloorMap[door.id],
      archStone: isDark ? "#28403E" : "#FAF4EA",
      plinthStone: isDark ? "#203432" : "#E5D5BF",
      brass: isDark ? "#E0B663" : "#C9983E",
      woodDark: isDark ? "#1E2B2A" : "#384642",
      glowWarm:
        door.id === "ai-lab"
          ? "#FFE4A6"
          : door.id === "experience-lab"
          ? "#FFD0C2"
          : door.id === "creative-corner"
          ? "#E1EED3"
          : "#C8ECE5",
    };
  }, [door.id, isDark]);

  // Smooth inward swing choreography, handle depress motion, and subtle interior studio motion
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 1 : 1 - Math.exp(-7.5 * dt);

    // Positive Y rotation around left hinge at x = -0.49 swings slab cleanly INWARD into -Z
    const targetAngle = isOpen ? 1.38 : isHovered ? 0.28 : 0;
    const targetHandleRot = isOpen ? -0.32 : isHovered ? -0.18 : 0;
    const targetRoomGlow = isOpen ? 4.4 : isHovered ? 2.6 : isDark ? 1.15 : 1.05;

    if (doorPivotRef.current) {
      doorPivotRef.current.rotation.y = THREE.MathUtils.lerp(
        doorPivotRef.current.rotation.y,
        targetAngle,
        speed
      );
    }

    if (handleRef.current) {
      handleRef.current.rotation.z = THREE.MathUtils.lerp(
        handleRef.current.rotation.z,
        targetHandleRot,
        speed
      );
    }

    if (roomLightRef.current) {
      roomLightRef.current.intensity = THREE.MathUtils.lerp(
        roomLightRef.current.intensity,
        targetRoomGlow,
        speed
      );
    }

    if (!reducedMotion && aiCoreRef.current) {
      aiCoreRef.current.rotation.y += dt * (isHovered || isOpen ? 0.85 : 0.35);
      aiCoreRef.current.position.y =
        1.14 + Math.sin(state.clock.elapsedTime * 1.4) * 0.025;
    }

    if (!reducedMotion && lensRef.current) {
      lensRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.65) * 0.14;
    }
  });

  const archSegments = simplified ? 18 : 28;
  const slatOffsets = simplified
    ? [-0.3, -0.1, 0.1, 0.3]
    : [-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36];

  return (
    <group position={position}>
      {/* =======================================================
          REAL 3D ENCLOSED ROOM INTERIOR BEHIND DOORWAY (z -0.12 to -3.55)
          ======================================================= */}
      <group>
        {/* Warm Interior Ceiling Spot Light */}
        <pointLight
          ref={roomLightRef}
          position={[0, 1.98, -1.65]}
          color={colors.glowWarm}
          intensity={isDark ? 1.2 : 1.05}
          distance={4.8}
          decay={1.8}
        />

        {/* Interior Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -1.85]}>
          <planeGeometry args={[1.38, 3.55]} />
          <meshStandardMaterial color={colors.roomFloor} roughness={0.85} />
        </mesh>

        {/* Interior Left & Right Dividing Walls */}
        <mesh position={[-0.68, 1.24, -1.85]}>
          <boxGeometry args={[0.06, 2.48, 3.55]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.9} />
        </mesh>
        <mesh position={[0.68, 1.24, -1.85]}>
          <boxGeometry args={[0.06, 2.48, 3.55]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.9} />
        </mesh>

        {/* Interior Ceiling */}
        <mesh position={[0, 2.46, -1.85]}>
          <boxGeometry args={[1.38, 0.08, 3.55]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.92} />
        </mesh>

        {/* Interior Back Accent Wall */}
        <mesh position={[0, 1.24, -3.56]}>
          <boxGeometry args={[1.4, 2.5, 0.08]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.88} />
        </mesh>

        {/* ---- DOMAIN 01 ROOM: BUILD LAB (Workstation + Browser Panes) ---- */}
        {door.id === "build-lab" && (
          <group>
            {/* Accent rug runner */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -1.7]}>
              <planeGeometry args={[0.72, 1.85]} />
              <meshStandardMaterial color="#183B3A" roughness={0.9} />
            </mesh>
            {/* Architect Desk */}
            <mesh position={[0, 0.72, -2.32]}>
              <boxGeometry args={[0.96, 0.05, 0.48]} />
              <meshStandardMaterial color="#B7895A" roughness={0.62} />
            </mesh>
            <mesh position={[-0.4, 0.36, -2.32]}>
              <boxGeometry args={[0.04, 0.72, 0.42]} />
              <meshStandardMaterial color="#183B3A" roughness={0.6} />
            </mesh>
            <mesh position={[0.4, 0.36, -2.32]}>
              <boxGeometry args={[0.04, 0.72, 0.42]} />
              <meshStandardMaterial color="#183B3A" roughness={0.6} />
            </mesh>
            {/* Widescreen Developer Monitor */}
            <mesh position={[0, 1.03, -2.42]}>
              <boxGeometry args={[0.64, 0.38, 0.03]} />
              <meshStandardMaterial color="#162221" roughness={0.4} metalness={0.35} />
            </mesh>
            <mesh position={[0, 1.03, -2.4]}>
              <planeGeometry args={[0.58, 0.32]} />
              <meshStandardMaterial
                color="#1B3C3B"
                emissive="#83B5AA"
                emissiveIntensity={0.45}
              />
            </mesh>
            {/* Code Lines Bars inside Monitor */}
            <mesh position={[-0.12, 1.09, -2.392]}>
              <planeGeometry args={[0.24, 0.032]} />
              <meshStandardMaterial
                color="#D5A64D"
                emissive="#D5A64D"
                emissiveIntensity={0.8}
              />
            </mesh>
            <mesh position={[0.06, 1.01, -2.392]}>
              <planeGeometry args={[0.34, 0.028]} />
              <meshStandardMaterial
                color="#F1E7D8"
                emissive="#F1E7D8"
                emissiveIntensity={0.6}
              />
            </mesh>
            {/* Monitor Stand + Keyboard Deck */}
            <mesh position={[0, 0.8, -2.42]}>
              <boxGeometry args={[0.08, 0.14, 0.05]} />
              <meshStandardMaterial color="#26312D" metalness={0.5} />
            </mesh>
            <mesh position={[0, 0.755, -2.18]}>
              <boxGeometry args={[0.32, 0.015, 0.12]} />
              <meshStandardMaterial color="#F1E7D8" roughness={0.5} />
            </mesh>
            {/* Wall-mounted Modular Architecture Panels */}
            {!simplified && (
              <>
                <mesh position={[-0.25, 1.56, -3.44]}>
                  <boxGeometry args={[0.34, 0.44, 0.025]} />
                  <meshStandardMaterial color="#183B3A" roughness={0.55} />
                </mesh>
                <mesh position={[0.21, 1.5, -3.44]}>
                  <boxGeometry args={[0.38, 0.32, 0.025]} />
                  <meshStandardMaterial
                    color="#9AA985"
                    emissive="#9AA985"
                    emissiveIntensity={0.22}
                  />
                </mesh>
              </>
            )}
          </group>
        )}

        {/* ---- DOMAIN 02 ROOM: AI LAB (Neural Core + Data Columns) ---- */}
        {door.id === "ai-lab" && (
          <group>
            {/* Center Stone Pedestal */}
            <mesh position={[0, 0.42, -2.32]}>
              <cylinderGeometry args={[0.26, 0.32, 0.84, 16]} />
              <meshStandardMaterial color="#1C2C2A" roughness={0.62} />
            </mesh>
            <mesh position={[0, 0.85, -2.32]}>
              <cylinderGeometry args={[0.29, 0.29, 0.04, 16]} />
              <meshStandardMaterial color="#D5A64D" metalness={0.6} roughness={0.3} />
            </mesh>

            {/* Orbiting 3D Neural Cluster */}
            <group ref={aiCoreRef} position={[0, 1.14, -2.32]}>
              <mesh>
                <octahedronGeometry args={[0.13, 0]} />
                <meshStandardMaterial
                  color="#D5A64D"
                  emissive="#D5A64D"
                  emissiveIntensity={0.65}
                  metalness={0.55}
                  roughness={0.22}
                />
              </mesh>
              {[
                [-0.22, 0.09, 0.04],
                [0.22, -0.05, 0.08],
                [0.06, 0.19, -0.14],
                [-0.1, -0.16, -0.1],
              ].map(([nx, ny, nz], idx) => (
                <mesh key={idx} position={[nx, ny, nz]}>
                  <sphereGeometry args={[0.042, 12, 12]} />
                  <meshStandardMaterial
                    color="#FAF4EA"
                    emissive="#FFE4A6"
                    emissiveIntensity={0.55}
                  />
                </mesh>
              ))}
            </group>

            {/* Twin Data-Pipeline Back Wall Panels */}
            <mesh position={[-0.28, 1.24, -3.38]}>
              <boxGeometry args={[0.32, 1.56, 0.04]} />
              <meshStandardMaterial
                color="#183B3A"
                emissive="#254C49"
                emissiveIntensity={0.45}
              />
            </mesh>
            <mesh position={[0.28, 1.24, -3.38]}>
              <boxGeometry args={[0.32, 1.56, 0.04]} />
              <meshStandardMaterial
                color="#D5A64D"
                emissive="#D5A64D"
                emissiveIntensity={0.35}
              />
            </mesh>
          </group>
        )}

        {/* ---- DOMAIN 03 ROOM: EXPERIENCE LAB (Drafting Easel + Interface Slabs) ---- */}
        {door.id === "experience-lab" && (
          <group>
            {/* Sculpted Drafting Stand */}
            <mesh position={[0, 0.48, -2.28]}>
              <boxGeometry args={[0.08, 0.96, 0.08]} />
              <meshStandardMaterial color="#183B3A" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.03, -2.28]}>
              <cylinderGeometry args={[0.26, 0.28, 0.05, 16]} />
              <meshStandardMaterial color="#183B3A" roughness={0.7} />
            </mesh>
            {/* Tilted Interface Artboard */}
            <group position={[0, 1.05, -2.25]} rotation={[-0.22, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.68, 0.5, 0.03]} />
                <meshStandardMaterial color="#FAF4EA" roughness={0.5} />
              </mesh>
              <mesh position={[-0.16, 0.06, 0.02]}>
                <planeGeometry args={[0.24, 0.24]} />
                <meshStandardMaterial
                  color="#CC735B"
                  emissive="#CC735B"
                  emissiveIntensity={0.3}
                />
              </mesh>
              <mesh position={[0.14, -0.04, 0.02]}>
                <planeGeometry args={[0.24, 0.34]} />
                <meshStandardMaterial color="#183B3A" roughness={0.5} />
              </mesh>
            </group>

            {/* Color Swatch Gallery on Back Wall */}
            {!simplified &&
              ["#CC735B", "#D5A64D", "#9AA985", "#183B3A"].map((hex, i) => (
                <mesh
                  key={hex}
                  position={[-0.33 + i * 0.22, 1.56, -3.44]}
                >
                  <boxGeometry args={[0.15, 0.24, 0.025]} />
                  <meshStandardMaterial color={hex} roughness={0.45} />
                </mesh>
              ))}
          </group>
        )}

        {/* ---- DOMAIN 04 ROOM: CREATIVE CORNER (Camera + Poster Gallery Wall) ---- */}
        {door.id === "creative-corner" && (
          <group>
            {/* Studio Side Credenza */}
            <mesh position={[0, 0.36, -2.22]}>
              <boxGeometry args={[0.88, 0.72, 0.42]} />
              <meshStandardMaterial color="#8E6947" roughness={0.72} />
            </mesh>
            {/* Stylized 3D Camera Body + Brass Lens */}
            <group position={[-0.08, 0.84, -2.18]}>
              <mesh>
                <boxGeometry args={[0.32, 0.2, 0.16]} />
                <meshStandardMaterial color="#1D2625" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.11, 0]}>
                <boxGeometry args={[0.14, 0.04, 0.1]} />
                <meshStandardMaterial color="#D5A64D" metalness={0.6} roughness={0.35} />
              </mesh>
              <mesh
                ref={lensRef}
                position={[0, 0, 0.11]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.075, 0.082, 0.1, 18]} />
                <meshStandardMaterial color="#D5A64D" metalness={0.75} roughness={0.25} />
              </mesh>
            </group>
            {/* Small Terracotta Planter beside Camera */}
            <mesh position={[0.26, 0.8, -2.16]}>
              <cylinderGeometry args={[0.075, 0.055, 0.16, 12]} />
              <meshStandardMaterial color="#CC735B" roughness={0.78} />
            </mesh>
            <mesh position={[0.26, 0.94, -2.16]}>
              <sphereGeometry args={[0.09, 10, 10]} />
              <meshStandardMaterial color="#6F845D" roughness={0.85} />
            </mesh>
            {/* Framed Editorial Posters on Back Wall */}
            <mesh position={[-0.24, 1.56, -3.44]}>
              <boxGeometry args={[0.34, 0.48, 0.03]} />
              <meshStandardMaterial color="#FAF4EA" roughness={0.65} />
            </mesh>
            <mesh position={[-0.24, 1.56, -3.42]}>
              <planeGeometry args={[0.26, 0.4]} />
              <meshStandardMaterial color="#CC735B" roughness={0.6} />
            </mesh>
            <mesh position={[0.24, 1.46, -3.44]}>
              <boxGeometry args={[0.34, 0.42, 0.03]} />
              <meshStandardMaterial color="#FAF4EA" roughness={0.65} />
            </mesh>
            <mesh position={[0.24, 1.46, -3.42]}>
              <planeGeometry args={[0.26, 0.34]} />
              <meshStandardMaterial color="#9AA985" roughness={0.6} />
            </mesh>
          </group>
        )}
      </group>

      {/* =======================================================
          EXTERIOR ARCHITECTURAL DOORWAY FRAME & CARPENTRY
          ======================================================= */}
      {/* Stepped Stone Threshold Plinth */}
      <mesh position={[0, 0.03, 0.08]} receiveShadow={castShadows}>
        <boxGeometry args={[1.34, 0.06, 0.42]} />
        <meshStandardMaterial
          color={colors.plinthStone}
          roughness={0.82}
          metalness={0.05}
        />
      </mesh>

      {/* Deep Revealed Jamb Sides */}
      <mesh
        position={[-0.56, 0.85, -0.02]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <boxGeometry args={[0.13, 1.58, 0.28]} />
        <meshStandardMaterial color={colors.archStone} roughness={0.72} />
      </mesh>
      <mesh
        position={[0.56, 0.85, -0.02]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <boxGeometry args={[0.13, 1.58, 0.28]} />
        <meshStandardMaterial color={colors.archStone} roughness={0.72} />
      </mesh>

      {/* Rounded Architectural Architrave Molding + Keystone Boss */}
      <mesh
        position={[0, 1.64, 0.05]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <torusGeometry args={[0.56, 0.064, 10, archSegments, Math.PI]} />
        <meshStandardMaterial color={colors.archStone} roughness={0.68} />
      </mesh>
      <mesh position={[0, 2.21, 0.085]} castShadow={castShadows}>
        <boxGeometry args={[0.14, 0.17, 0.09]} />
        <meshStandardMaterial color={colors.brass} metalness={0.42} roughness={0.48} />
      </mesh>

      {/* Visible Brass Butt Hinges Mounted along Left Jamb Edge */}
      {[0.34, 0.94, 1.48].map((hy, idx) => (
        <mesh key={idx} position={[-0.49, hy, 0.065]}>
          <cylinderGeometry args={[0.017, 0.017, 0.09, 10]} />
          <meshStandardMaterial color={colors.brass} metalness={0.82} roughness={0.28} />
        </mesh>
      ))}

      {/* Hinged Door Pivot anchored along Left Inner Jamb Edge */}
      <group
        ref={doorPivotRef}
        position={[-0.49, 0.06, 0.02]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverChange(door.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHoverChange(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(door.id);
        }}
      >
        {/* Main Lower Door Leaf Slab */}
        <mesh
          position={[0.49, 0.79, 0]}
          castShadow={castShadows}
          receiveShadow={castShadows}
        >
          <boxGeometry args={[0.98, 1.58, 0.065]} />
          <meshStandardMaterial
            color={colors.leaf}
            roughness={door.id === "build-lab" ? 0.56 : 0.64}
            metalness={door.id === "ai-lab" ? 0.18 : 0.06}
          />
        </mesh>

        {/* Rounded Arched Tympanum Door Top (thetaStart=PI/2 places semicircle cleanly across top +Y half) */}
        <mesh
          position={[0.49, 1.58, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow={castShadows}
          receiveShadow={castShadows}
        >
          <cylinderGeometry
            args={[0.49, 0.49, 0.065, archSegments, 1, false, Math.PI / 2, Math.PI]}
          />
          <meshStandardMaterial
            color={colors.leaf}
            roughness={0.62}
            metalness={door.id === "ai-lab" ? 0.16 : 0.06}
          />
        </mesh>

        {/* Perimeter Molded Rail & Stiles */}
        <mesh position={[0.49, 0.09, 0.036]}>
          <boxGeometry args={[0.94, 0.12, 0.018]} />
          <meshStandardMaterial color={colors.trim} roughness={0.5} />
        </mesh>
        <mesh position={[0.49, 1.48, 0.036]}>
          <boxGeometry args={[0.94, 0.08, 0.018]} />
          <meshStandardMaterial color={colors.trim} roughness={0.5} />
        </mesh>
        <mesh position={[0.065, 0.79, 0.036]}>
          <boxGeometry args={[0.08, 1.5, 0.018]} />
          <meshStandardMaterial color={colors.trim} roughness={0.5} />
        </mesh>
        <mesh position={[0.915, 0.79, 0.036]}>
          <boxGeometry args={[0.08, 1.5, 0.018]} />
          <meshStandardMaterial color={colors.trim} roughness={0.5} />
        </mesh>

        {/* Recessed Vertical Fluted Joinery Slats */}
        {slatOffsets.map((offset) => (
          <mesh
            key={offset}
            position={[0.49 + offset, 0.78, 0.034]}
            castShadow={castShadows}
          >
            <boxGeometry args={[0.042, 1.18, 0.022]} />
            <meshStandardMaterial
              color={colors.trim}
              roughness={0.55}
              metalness={0.14}
            />
          </mesh>
        ))}

        {/* Domain-Specific Upper Architectural Tympanum Emblem */}
        {door.id === "build-lab" && (
          <group position={[0.49, 1.66, 0.046]}>
            <mesh>
              <boxGeometry args={[0.38, 0.22, 0.018]} />
              <meshStandardMaterial color="#FAF4EA" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.08, 0.012]}>
              <boxGeometry args={[0.34, 0.035, 0.012]} />
              <meshStandardMaterial color="#CC735B" />
            </mesh>
            <mesh position={[-0.08, -0.02, 0.012]}>
              <boxGeometry args={[0.14, 0.08, 0.012]} />
              <meshStandardMaterial color="#9AA985" />
            </mesh>
          </group>
        )}

        {door.id === "ai-lab" && (
          <group position={[0.49, 1.68, 0.05]}>
            <mesh>
              <torusGeometry args={[0.11, 0.012, 8, 20]} />
              <meshStandardMaterial color="#183B3A" metalness={0.5} roughness={0.35} />
            </mesh>
            {[
              [-0.07, 0.04, 0.01],
              [0.07, 0.04, 0.01],
              [0, -0.07, 0.01],
            ].map(([nx, ny, nz], idx) => (
              <mesh key={idx} position={[nx, ny, nz]}>
                <sphereGeometry args={[0.028, 12, 12]} />
                <meshStandardMaterial
                  color="#183B3A"
                  emissive="#FAF4EA"
                  emissiveIntensity={isHovered ? 0.7 : 0.22}
                />
              </mesh>
            ))}
          </group>
        )}

        {door.id === "experience-lab" && (
          <group position={[0.49, 1.66, 0.048]}>
            <mesh position={[-0.06, 0.02, 0.006]}>
              <boxGeometry args={[0.22, 0.16, 0.012]} />
              <meshStandardMaterial color="#FAF4EA" roughness={0.4} />
            </mesh>
            <mesh position={[0.07, -0.03, 0.016]}>
              <boxGeometry args={[0.2, 0.14, 0.012]} />
              <meshStandardMaterial color="#183B3A" roughness={0.4} />
            </mesh>
          </group>
        )}

        {door.id === "creative-corner" && (
          <group position={[0.49, 1.68, 0.048]}>
            <mesh>
              <ringGeometry args={[0.075, 0.125, 18]} />
              <meshStandardMaterial
                color="#183B3A"
                side={THREE.DoubleSide}
                roughness={0.35}
              />
            </mesh>
            <mesh position={[0, 0, 0.01]}>
              <cylinderGeometry args={[0.04, 0.04, 0.018, 14]} />
              <meshStandardMaterial color="#D5A64D" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>
        )}

        {/* Crafted Brass Escutcheon & Rotating Lever Handle */}
        <group position={[0.84, 0.88, 0.052]}>
          <mesh>
            <boxGeometry args={[0.065, 0.18, 0.016]} />
            <meshStandardMaterial
              color={colors.brass}
              roughness={0.28}
              metalness={0.82}
            />
          </mesh>
          <group ref={handleRef} position={[0, 0.02, 0.026]}>
            <mesh position={[-0.07, 0, 0]}>
              <boxGeometry
                args={[
                  door.id === "build-lab" ? 0.16 : 0.14,
                  door.id === "experience-lab" ? 0.032 : 0.024,
                  0.024,
                ]}
              />
              <meshStandardMaterial
                color={colors.brass}
                roughness={0.22}
                metalness={0.88}
                emissive={colors.brass}
                emissiveIntensity={isHovered ? 0.35 : 0}
              />
            </mesh>
          </group>
          <mesh position={[0, -0.048, 0.012]}>
            <cylinderGeometry args={[0.012, 0.012, 0.01, 10]} />
            <meshStandardMaterial color="#181F1D" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
