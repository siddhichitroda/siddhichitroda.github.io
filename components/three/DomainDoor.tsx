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
  isAnyHovered: boolean;
  isOpen: boolean;
  simplified: boolean;
  reducedMotion: boolean;
  castShadows: boolean;
  onHoverChange: (id: DomainDoorId | null) => void;
  onSelect: (id: DomainDoorId) => void;
}

/**
 * High-craft 3D architectural arched door with stepped stone casing, base plinths,
 * continuous vertical wood fluting grooves, brushed brass nameplate & lever hardware,
 * visible left hinges, and a full furnished domain room behind every doorway.
 */
export function DomainDoor({
  door,
  position,
  isDark,
  isHovered,
  isAnyHovered,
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
      "build-lab": isDark ? "#1C2840" : "#22304A",
      "ai-lab": isDark ? "#3F2D37" : "#4A3540",
      "experience-lab": isDark ? "#66705D" : "#7A8670",
      "creative-corner": isDark ? "#8C4826" : "#A4552C",
    };

    const fluteMap: Record<DomainDoorId, string> = {
      "build-lab": isDark ? "#141D30" : "#182438",
      "ai-lab": isDark ? "#2D1F27" : "#382730",
      "experience-lab": isDark ? "#525C4B" : "#64705B",
      "creative-corner": isDark ? "#70371B" : "#894320",
    };

    const roomWallMap: Record<DomainDoorId, string> = {
      "build-lab": isDark ? "#121720" : "#F3F2F0",
      "ai-lab": isDark ? "#1B151A" : "#F6F2F4",
      "experience-lab": isDark ? "#181C16" : "#F4F5F1",
      "creative-corner": isDark ? "#201714" : "#F7F1ED",
    };

    const roomFloorMap: Record<DomainDoorId, string> = {
      "build-lab": isDark ? "#0D1118" : "#DCDAD6",
      "ai-lab": isDark ? "#141014" : "#E1DCE0",
      "experience-lab": isDark ? "#111510" : "#DCDFD8",
      "creative-corner": isDark ? "#17110E" : "#E3D8D1",
    };

    return {
      leaf: leafMap[door.id],
      flute: fluteMap[door.id],
      roomWall: roomWallMap[door.id],
      roomFloor: roomFloorMap[door.id],
      casing: isDark ? "#3A3434" : "#F2EFEC",
      casingInner: isDark ? "#2C2727" : "#E2DDD8",
      plinthStone: isDark ? "#2F2A2A" : "#EAE6E2",
      brass: isDark ? "#D9B97E" : "#C9A562",
      brassPlaque: isDark ? "#B59457" : "#C7A667",
      glowWarm:
        door.id === "build-lab"
          ? "#E4ECF8"
          : door.id === "ai-lab"
          ? "#F6DFEC"
          : door.id === "experience-lab"
          ? "#E7F0DF"
          : "#FBE5D8",
    };
  }, [door.id, isDark]);

  // Smooth inward swing, tactile handle rotation, dimmer focus attenuation, and subtle studio motion
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 1 : 1 - Math.exp(-7.5 * dt);

    const targetAngle = isOpen ? 1.42 : isHovered ? 0.25 : 0;
    const targetHandleRot = isOpen ? -0.36 : isHovered ? -0.2 : 0;
    const targetRoomGlow = isOpen
      ? 5.2
      : isHovered
      ? 3.1
      : isAnyHovered
      ? 0.35
      : isDark
      ? 1.15
      : 1.05;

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
      aiCoreRef.current.rotation.y += dt * (isHovered || isOpen ? 0.9 : 0.35);
      aiCoreRef.current.position.y =
        1.14 + Math.sin(state.clock.elapsedTime * 1.4) * 0.025;
    }

    if (!reducedMotion && lensRef.current) {
      lensRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.65) * 0.14;
    }
  });

  const archSegments = simplified ? 20 : 30;
  // Fine vertical fluted ribs extending cleanly up toward arch spring line
  const fluteRibs = useMemo(() => {
    const count = simplified ? 9 : 13;
    const span = 0.84;
    return Array.from({ length: count }).map((_, idx) => {
      const offset = -span / 2 + (idx / (count - 1)) * span;
      // Curve top height smoothly underneath circular door radius (0.48)
      const radialY = Math.sqrt(Math.max(0, 0.46 * 0.46 - offset * offset));
      const ribHeight = 1.44 + radialY * 0.92;
      return { offset, ribHeight, centerY: ribHeight / 2 + 0.08 };
    });
  }, [simplified]);

  return (
    <group position={position}>
      {/* =======================================================
          REAL 3D ENCLOSED STUDIO ROOM BEHIND EVERY DOORWAY (z -0.12 to -3.65)
          ======================================================= */}
      <group>
        <pointLight
          ref={roomLightRef}
          position={[0, 2.02, -1.75]}
          color={colors.glowWarm}
          intensity={isDark ? 1.15 : 1.05}
          distance={5.2}
          decay={1.7}
        />

        {/* Room Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -1.88]}>
          <planeGeometry args={[1.38, 3.6]} />
          <meshStandardMaterial color={colors.roomFloor} roughness={0.86} />
        </mesh>

        {/* Left & Right Dividing Walls */}
        <mesh position={[-0.68, 1.24, -1.88]}>
          <boxGeometry args={[0.06, 2.48, 3.6]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.9} />
        </mesh>
        <mesh position={[0.68, 1.24, -1.88]}>
          <boxGeometry args={[0.06, 2.48, 3.6]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.9} />
        </mesh>

        {/* Room Ceiling */}
        <mesh position={[0, 2.46, -1.88]}>
          <boxGeometry args={[1.38, 0.08, 3.6]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.92} />
        </mesh>

        {/* Back Accent Wall */}
        <mesh position={[0, 1.24, -3.58]}>
          <boxGeometry args={[1.4, 2.5, 0.08]} />
          <meshStandardMaterial color={colors.roomWall} roughness={0.88} />
        </mesh>

        {/* ---- 01 BUILD LAB: Developer Desk + Studio Monitor + Browser Panes ---- */}
        {door.id === "build-lab" && (
          <group>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -1.7]}>
              <planeGeometry args={[0.76, 1.85]} />
              <meshStandardMaterial color="#22304A" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.72, -2.34]}>
              <boxGeometry args={[0.98, 0.048, 0.48]} />
              <meshStandardMaterial color="#B58E65" roughness={0.58} />
            </mesh>
            <mesh position={[-0.41, 0.36, -2.34]}>
              <boxGeometry args={[0.04, 0.72, 0.42]} />
              <meshStandardMaterial color="#1A1818" roughness={0.6} />
            </mesh>
            <mesh position={[0.41, 0.36, -2.34]}>
              <boxGeometry args={[0.04, 0.72, 0.42]} />
              <meshStandardMaterial color="#1A1818" roughness={0.6} />
            </mesh>
            {/* Wide Developer Display */}
            <mesh position={[0, 1.04, -2.44]}>
              <boxGeometry args={[0.66, 0.39, 0.028]} />
              <meshStandardMaterial color="#16181E" roughness={0.35} metalness={0.4} />
            </mesh>
            <mesh position={[0, 1.04, -2.42]}>
              <planeGeometry args={[0.6, 0.33]} />
              <meshStandardMaterial
                color="#1F293B"
                emissive="#5B78A8"
                emissiveIntensity={0.48}
              />
            </mesh>
            <mesh position={[-0.1, 1.1, -2.41]}>
              <planeGeometry args={[0.26, 0.032]} />
              <meshStandardMaterial
                color="#E8E4E0"
                emissive="#E8E4E0"
                emissiveIntensity={0.75}
              />
            </mesh>
            <mesh position={[0.05, 1.02, -2.41]}>
              <planeGeometry args={[0.36, 0.026]} />
              <meshStandardMaterial
                color="#C4B0B0"
                emissive="#C4B0B0"
                emissiveIntensity={0.65}
              />
            </mesh>
            <mesh position={[0, 0.8, -2.44]}>
              <boxGeometry args={[0.08, 0.14, 0.05]} />
              <meshStandardMaterial color="#252528" metalness={0.5} />
            </mesh>
            <mesh position={[0, 0.755, -2.2]}>
              <boxGeometry args={[0.34, 0.015, 0.12]} />
              <meshStandardMaterial color="#F0ECE9" roughness={0.5} />
            </mesh>
            {!simplified && (
              <>
                <mesh position={[-0.25, 1.56, -3.46]}>
                  <boxGeometry args={[0.35, 0.44, 0.025]} />
                  <meshStandardMaterial color="#22304A" roughness={0.55} />
                </mesh>
                <mesh position={[0.22, 1.5, -3.46]}>
                  <boxGeometry args={[0.38, 0.32, 0.025]} />
                  <meshStandardMaterial
                    color="#E8E4E0"
                    emissive="#C4B0B0"
                    emissiveIntensity={0.22}
                  />
                </mesh>
              </>
            )}
          </group>
        )}

        {/* ---- 02 AI LAB: Pedestal + Orbiting Neural Node Structure + Data Slabs ---- */}
        {door.id === "ai-lab" && (
          <group>
            <mesh position={[0, 0.42, -2.32]}>
              <cylinderGeometry args={[0.26, 0.32, 0.84, 16]} />
              <meshStandardMaterial color="#231B20" roughness={0.58} />
            </mesh>
            <mesh position={[0, 0.85, -2.32]}>
              <cylinderGeometry args={[0.29, 0.29, 0.04, 16]} />
              <meshStandardMaterial color="#C9A562" metalness={0.65} roughness={0.28} />
            </mesh>
            <group ref={aiCoreRef} position={[0, 1.14, -2.32]}>
              <mesh>
                <octahedronGeometry args={[0.13, 0]} />
                <meshStandardMaterial
                  color="#D4B483"
                  emissive="#C9A562"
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
                    color="#F0ECE9"
                    emissive="#F6DFEC"
                    emissiveIntensity={0.65}
                  />
                </mesh>
              ))}
            </group>
            {/* Structured Data Boards on Back Wall */}
            <mesh position={[-0.28, 1.24, -3.4]}>
              <boxGeometry args={[0.32, 1.56, 0.04]} />
              <meshStandardMaterial
                color="#4A3540"
                emissive="#6E4A5D"
                emissiveIntensity={0.4}
              />
            </mesh>
            <mesh position={[0.28, 1.24, -3.4]}>
              <boxGeometry args={[0.32, 1.56, 0.04]} />
              <meshStandardMaterial
                color="#D9C6C6"
                emissive="#C9A562"
                emissiveIntensity={0.25}
              />
            </mesh>
          </group>
        )}

        {/* ---- 03 EXPERIENCE LAB: Drafting Easel + Figma Wireframes + Palette Swatches ---- */}
        {door.id === "experience-lab" && (
          <group>
            <mesh position={[0, 0.48, -2.28]}>
              <boxGeometry args={[0.08, 0.96, 0.08]} />
              <meshStandardMaterial color="#1A1818" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.03, -2.28]}>
              <cylinderGeometry args={[0.26, 0.28, 0.05, 16]} />
              <meshStandardMaterial color="#1A1818" roughness={0.7} />
            </mesh>
            <group position={[0, 1.05, -2.25]} rotation={[-0.22, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.68, 0.5, 0.03]} />
                <meshStandardMaterial color="#F2EFEC" roughness={0.5} />
              </mesh>
              <mesh position={[-0.16, 0.06, 0.02]}>
                <planeGeometry args={[0.24, 0.24]} />
                <meshStandardMaterial
                  color="#7A8670"
                  emissive="#7A8670"
                  emissiveIntensity={0.28}
                />
              </mesh>
              <mesh position={[0.14, -0.04, 0.02]}>
                <planeGeometry args={[0.24, 0.34]} />
                <meshStandardMaterial color="#1A1818" roughness={0.5} />
              </mesh>
            </group>
            {!simplified &&
              ["#22304A", "#4A3540", "#7A8670", "#A4552C"].map((hex, i) => (
                <mesh key={hex} position={[-0.33 + i * 0.22, 1.56, -3.46]}>
                  <boxGeometry args={[0.15, 0.24, 0.025]} />
                  <meshStandardMaterial color={hex} roughness={0.45} />
                </mesh>
              ))}
          </group>
        )}

        {/* ---- 04 CREATIVE CORNER: Studio Camera + Timeline Board + Posters ---- */}
        {door.id === "creative-corner" && (
          <group>
            <mesh position={[0, 0.36, -2.22]}>
              <boxGeometry args={[0.88, 0.72, 0.42]} />
              <meshStandardMaterial color="#7C5638" roughness={0.7} />
            </mesh>
            <group position={[-0.08, 0.84, -2.18]}>
              <mesh>
                <boxGeometry args={[0.32, 0.2, 0.16]} />
                <meshStandardMaterial color="#1A1818" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.11, 0]}>
                <boxGeometry args={[0.14, 0.04, 0.1]} />
                <meshStandardMaterial color="#C9A562" metalness={0.62} roughness={0.32} />
              </mesh>
              <mesh
                ref={lensRef}
                position={[0, 0, 0.11]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.075, 0.082, 0.1, 18]} />
                <meshStandardMaterial color="#C9A562" metalness={0.75} roughness={0.24} />
              </mesh>
            </group>
            <mesh position={[0.26, 0.8, -2.16]}>
              <cylinderGeometry args={[0.075, 0.055, 0.16, 12]} />
              <meshStandardMaterial color="#A4552C" roughness={0.74} />
            </mesh>
            <mesh position={[0.26, 0.94, -2.16]}>
              <sphereGeometry args={[0.09, 10, 10]} />
              <meshStandardMaterial color="#7A8670" roughness={0.85} />
            </mesh>
            <mesh position={[-0.24, 1.56, -3.46]}>
              <boxGeometry args={[0.34, 0.48, 0.03]} />
              <meshStandardMaterial color="#F2EFEC" roughness={0.62} />
            </mesh>
            <mesh position={[-0.24, 1.56, -3.44]}>
              <planeGeometry args={[0.26, 0.4]} />
              <meshStandardMaterial color="#A4552C" roughness={0.55} />
            </mesh>
            <mesh position={[0.24, 1.46, -3.46]}>
              <boxGeometry args={[0.34, 0.42, 0.03]} />
              <meshStandardMaterial color="#F2EFEC" roughness={0.62} />
            </mesh>
            <mesh position={[0.24, 1.46, -3.44]}>
              <planeGeometry args={[0.26, 0.34]} />
              <meshStandardMaterial color="#7A8670" roughness={0.55} />
            </mesh>
          </group>
        )}
      </group>

      {/* =======================================================
          ARCHITECTURAL CASING, PLINTH BLOCKS & STEPPED TRIM
          ======================================================= */}
      {/* Threshold Floor Sill */}
      <mesh position={[0, 0.025, 0.08]} receiveShadow={castShadows}>
        <boxGeometry args={[1.34, 0.05, 0.38]} />
        <meshStandardMaterial
          color={colors.plinthStone}
          roughness={0.78}
          metalness={0.05}
        />
      </mesh>

      {/* Carved Lower Baseboard Plinth Blocks */}
      <mesh position={[-0.565, 0.09, 0.05]} castShadow={castShadows}>
        <boxGeometry args={[0.16, 0.18, 0.24]} />
        <meshStandardMaterial color={colors.casing} roughness={0.65} />
      </mesh>
      <mesh position={[0.565, 0.09, 0.05]} castShadow={castShadows}>
        <boxGeometry args={[0.16, 0.18, 0.24]} />
        <meshStandardMaterial color={colors.casing} roughness={0.65} />
      </mesh>

      {/* Main Vertical Casing Jambs */}
      <mesh
        position={[-0.56, 0.9, -0.01]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <boxGeometry args={[0.125, 1.52, 0.26]} />
        <meshStandardMaterial color={colors.casing} roughness={0.68} />
      </mesh>
      <mesh
        position={[0.56, 0.9, -0.01]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <boxGeometry args={[0.125, 1.52, 0.26]} />
        <meshStandardMaterial color={colors.casing} roughness={0.68} />
      </mesh>

      {/* Inner Stepped Bead Jamb Liner */}
      <mesh position={[-0.505, 0.85, 0.05]}>
        <boxGeometry args={[0.026, 1.58, 0.05]} />
        <meshStandardMaterial color={colors.casingInner} roughness={0.62} />
      </mesh>
      <mesh position={[0.505, 0.85, 0.05]}>
        <boxGeometry args={[0.026, 1.58, 0.05]} />
        <meshStandardMaterial color={colors.casingInner} roughness={0.62} />
      </mesh>

      {/* Stepped Semi-Circular Architrave Crown Molding (No chunky blocky capstone) */}
      <mesh
        position={[0, 1.64, 0.04]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <torusGeometry args={[0.56, 0.064, 12, archSegments, Math.PI]} />
        <meshStandardMaterial color={colors.casing} roughness={0.64} />
      </mesh>
      <mesh position={[0, 1.64, 0.06]}>
        <torusGeometry args={[0.505, 0.018, 8, archSegments, Math.PI]} />
        <meshStandardMaterial color={colors.casingInner} roughness={0.58} />
      </mesh>

      {/* Visible Turned Brass Butt Hinges on Left Jamb */}
      {[0.32, 0.92, 1.48].map((hy, idx) => (
        <mesh key={idx} position={[-0.492, hy, 0.062]}>
          <cylinderGeometry args={[0.016, 0.016, 0.085, 10]} />
          <meshStandardMaterial color={colors.brass} metalness={0.84} roughness={0.24} />
        </mesh>
      ))}

      {/* =======================================================
          HINGED FLUTED WOOD DOOR LEAF & BRASS HARDWARE
          ======================================================= */}
      <group
        ref={doorPivotRef}
        position={[-0.49, 0.055, 0.02]}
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
        {/* Main Lower Door Slab with Depth Edge */}
        <mesh
          position={[0.49, 0.79, 0]}
          castShadow={castShadows}
          receiveShadow={castShadows}
        >
          <boxGeometry args={[0.98, 1.58, 0.072]} />
          <meshStandardMaterial
            color={colors.leaf}
            roughness={0.48}
            metalness={0.08}
          />
        </mesh>

        {/* Rounded Arched Tympanum Door Top (thetaStart=PI/2 places semicircle cleanly across top +Y) */}
        <mesh
          position={[0.49, 1.58, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow={castShadows}
          receiveShadow={castShadows}
        >
          <cylinderGeometry
            args={[0.49, 0.49, 0.072, archSegments, 1, false, Math.PI / 2, Math.PI]}
          />
          <meshStandardMaterial
            color={colors.leaf}
            roughness={0.48}
            metalness={0.08}
          />
        </mesh>

        {/* Fine Continuous Tonal Vertical Wood Fluting Extending cleanly up inside Arch */}
        {fluteRibs.map((rib, idx) => (
          <mesh key={idx} position={[0.49 + rib.offset, rib.centerY, 0.038]}>
            <boxGeometry args={[0.022, rib.ribHeight, 0.01]} />
            <meshStandardMaterial
              color={colors.flute}
              roughness={0.56}
              metalness={0.05}
            />
          </mesh>
        ))}

        {/* Beveled Brushed-Brass Door Nameplate Plaque at Eye Level with Corner Rivets */}
        <group position={[0.49, 1.44, 0.048]}>
          <mesh castShadow={castShadows}>
            <boxGeometry args={[0.58, 0.145, 0.016]} />
            <meshStandardMaterial
              color={colors.brassPlaque}
              metalness={0.78}
              roughness={0.28}
              emissive={colors.brassPlaque}
              emissiveIntensity={isHovered ? 0.18 : 0.04}
            />
          </mesh>
          {/* Thin recessed engraved nameplate text-bar motif */}
          <mesh position={[0, 0.016, 0.01]}>
            <boxGeometry args={[0.36, 0.018, 0.004]} />
            <meshStandardMaterial color="#1A1818" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.018, 0.01]}>
            <boxGeometry args={[0.24, 0.014, 0.004]} />
            <meshStandardMaterial color="#1A1818" roughness={0.6} />
          </mesh>
          {/* Four Brass Rivets */}
          {[
            [-0.255, 0.048],
            [0.255, 0.048],
            [-0.255, -0.048],
            [0.255, -0.048],
          ].map(([rx, ry], idx) => (
            <mesh key={idx} position={[rx, ry, 0.01]}>
              <sphereGeometry args={[0.009, 8, 8]} />
              <meshStandardMaterial color="#FAF4EA" metalness={0.85} roughness={0.2} />
            </mesh>
          ))}
        </group>

        {/* Circular Turned Brass Rose + Contoured Lever Handle + Keyhole */}
        <group position={[0.845, 0.88, 0.048]}>
          {/* Round Brass Rose Backplate */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.048, 0.052, 0.016, 18]} />
            <meshStandardMaterial color={colors.brass} roughness={0.24} metalness={0.86} />
          </mesh>
          {/* Rotating Lever Spindle */}
          <group ref={handleRef} position={[0, 0, 0.03]}>
            <mesh position={[-0.075, 0, 0]}>
              <boxGeometry args={[0.165, 0.025, 0.022]} />
              <meshStandardMaterial
                color={colors.brass}
                roughness={0.2}
                metalness={0.9}
                emissive={colors.brass}
                emissiveIntensity={isHovered ? 0.3 : 0}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[-0.155, 0, 0]}>
              <cylinderGeometry args={[0.013, 0.015, 0.024, 10]} />
              <meshStandardMaterial color={colors.brass} roughness={0.2} metalness={0.9} />
            </mesh>
          </group>
          {/* Separate Oval Brass Keyhole Escutcheon beneath Lever */}
          <mesh position={[0, -0.105, 0]}>
            <boxGeometry args={[0.036, 0.068, 0.012]} />
            <meshStandardMaterial color={colors.brass} roughness={0.26} metalness={0.84} />
          </mesh>
          <mesh position={[0, -0.108, 0.009]}>
            <boxGeometry args={[0.01, 0.026, 0.008]} />
            <meshStandardMaterial color="#141212" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
