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
 * Procedural 3D arched doorway with pivoted hinged leaf, domain-specific handle relief,
 * threshold illumination, and smooth hover/open door rotation.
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
  const portalLightRef = useRef<THREE.PointLight>(null);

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

    return {
      leaf: leafMap[door.id],
      trim: trimMap[door.id],
      archStone: isDark ? "#28403E" : "#FAF4EA",
      plinthStone: isDark ? "#203432" : "#E5D5BF",
      brass: isDark ? "#E0B663" : "#C9983E",
      glowWarm:
        door.id === "ai-lab"
          ? "#FFE4A6"
          : door.id === "experience-lab"
          ? "#FFD0C2"
          : door.id === "creative-corner"
          ? "#E1EED3"
          : "#D8EFEA",
    };
  }, [door.id, isDark]);

  // Smooth hinged swing animation & tactile brass handle tilt
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 1 : 1 - Math.exp(-7 * dt);

    const targetAngle = isOpen ? -1.16 : isHovered ? -0.22 : 0;
    const targetHandleRot = isOpen ? -0.26 : isHovered ? -0.14 : 0;
    const targetGlow = isOpen ? 3.2 : isHovered ? 2.1 : isDark ? 0.9 : 0.65;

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

    if (portalLightRef.current) {
      portalLightRef.current.intensity = THREE.MathUtils.lerp(
        portalLightRef.current.intensity,
        targetGlow,
        speed
      );
    }
  });

  const archSegments = simplified ? 18 : 28;
  const slatOffsets = simplified
    ? [-0.3, -0.1, 0.1, 0.3]
    : [-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36];

  return (
    <group position={position}>
      {/* Stepped Stone Threshold Plinth */}
      <mesh position={[0, 0.03, 0.08]} receiveShadow={castShadows}>
        <boxGeometry args={[1.32, 0.06, 0.38]} />
        <meshStandardMaterial
          color={colors.plinthStone}
          roughness={0.82}
          metalness={0.05}
        />
      </mesh>

      {/* Interior Lit Sanctuary Glow Behind Doorway */}
      <mesh position={[0, 1.08, -0.46]}>
        <planeGeometry args={[0.98, 2.1]} />
        <meshStandardMaterial
          color={colors.glowWarm}
          emissive={colors.glowWarm}
          emissiveIntensity={isOpen ? 1.15 : isHovered ? 0.72 : 0.38}
          roughness={0.9}
        />
      </mesh>

      {/* Threshold Spotlight illuminating door opening & floor spill */}
      <pointLight
        ref={portalLightRef}
        position={[0, 1.35, 0.35]}
        color={colors.glowWarm}
        intensity={isHovered ? 2.1 : 0.75}
        distance={2.9}
        decay={2}
      />

      {/* Side Doorway Jamb Pilasters */}
      <mesh
        position={[-0.56, 0.85, 0.04]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <boxGeometry args={[0.12, 1.58, 0.18]} />
        <meshStandardMaterial color={colors.archStone} roughness={0.72} />
      </mesh>
      <mesh
        position={[0.56, 0.85, 0.04]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <boxGeometry args={[0.12, 1.58, 0.18]} />
        <meshStandardMaterial color={colors.archStone} roughness={0.72} />
      </mesh>

      {/* Rounded Architectural Architrave Molding */}
      <mesh
        position={[0, 1.64, 0.05]}
        castShadow={castShadows}
        receiveShadow={castShadows}
      >
        <torusGeometry args={[0.56, 0.062, 10, archSegments, Math.PI]} />
        <meshStandardMaterial color={colors.archStone} roughness={0.68} />
      </mesh>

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
          <boxGeometry args={[0.98, 1.58, 0.075]} />
          <meshStandardMaterial
            color={colors.leaf}
            roughness={0.56}
            metalness={0.08}
          />
        </mesh>

        {/* Semicircular Arched Door Crown (flush in X-Y plane facing camera) */}
        <mesh
          position={[0.49, 1.58, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          castShadow={castShadows}
          receiveShadow={castShadows}
        >
          <cylinderGeometry
            args={[0.49, 0.49, 0.075, archSegments, 1, false, -Math.PI / 2, Math.PI]}
          />
          <meshStandardMaterial
            color={colors.leaf}
            roughness={0.56}
            metalness={0.08}
          />
        </mesh>

        {/* Textured Architectural Fluted Battens */}
        {slatOffsets.map((sx) => (
          <mesh key={sx} position={[0.49 + sx, 0.79, 0.041]}>
            <boxGeometry args={[0.024, 1.44, 0.012]} />
            <meshStandardMaterial
              color={colors.leaf}
              roughness={0.48}
              metalness={0.12}
            />
          </mesh>
        ))}

        {/* Architectural Brass Plaque Header Bar (no canvas text needed) */}
        <mesh position={[0.49, 1.42, 0.048]}>
          <boxGeometry args={[0.56, 0.16, 0.02]} />
          <meshStandardMaterial
            color={colors.brass}
            roughness={0.28}
            metalness={0.78}
            emissive={colors.brass}
            emissiveIntensity={isHovered || isOpen ? 0.25 : 0.05}
          />
        </mesh>

        {/* Domain-Specific Architectural Door Relief on Upper Transom */}
        {door.id === "build-lab" && (
          <group position={[0.49, 1.66, 0.048]}>
            {/* Code Browser Window Relief */}
            <mesh>
              <boxGeometry args={[0.38, 0.22, 0.014]} />
              <meshStandardMaterial color={colors.trim} roughness={0.4} />
            </mesh>
            <mesh position={[-0.08, -0.02, 0.011]}>
              <boxGeometry args={[0.16, 0.03, 0.008]} />
              <meshStandardMaterial color="#D5A64D" />
            </mesh>
            <mesh position={[0.04, 0.04, 0.011]}>
              <boxGeometry args={[0.24, 0.025, 0.008]} />
              <meshStandardMaterial color="#183B3A" />
            </mesh>
          </group>
        )}

        {door.id === "ai-lab" && (
          <group position={[0.49, 1.68, 0.05]}>
            {/* Subtle Neural Node Triad Medallion */}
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
                  emissiveIntensity={isHovered ? 0.65 : 0.2}
                />
              </mesh>
            ))}
          </group>
        )}

        {door.id === "experience-lab" && (
          <group position={[0.49, 1.66, 0.048]}>
            {/* Layered UI Grid Artboards */}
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
            {/* Studio Viewfinder / Gallery Frame Relief */}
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

        {/* Crafted Brass Door Escutcheon & Rotating Handle */}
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
                emissiveIntensity={isHovered ? 0.3 : 0}
              />
            </mesh>
          </group>
          {/* Keyhole Escutcheon */}
          <mesh position={[0, -0.048, 0.012]}>
            <cylinderGeometry args={[0.012, 0.012, 0.01, 10]} />
            <meshStandardMaterial color="#181F1D" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
