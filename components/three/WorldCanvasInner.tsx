"use client";

import { Canvas } from "@react-three/fiber";
import type { TouchEvent } from "react";
import { useCallback, useEffect, useRef } from "react";
import type { DomainDoorId } from "@/data/portfolio";
import { PortfolioWorld, type WorldRenderTier } from "./PortfolioWorld";

interface WorldCanvasInnerProps {
  isDark: boolean;
  tier: WorldRenderTier;
  reducedMotion: boolean;
  isInViewport: boolean;
  hoveredDoor: DomainDoorId | null;
  enteringDoor: DomainDoorId | null;
  onHoverDoor: (id: DomainDoorId | null) => void;
  onSelectDoor: (id: DomainDoorId) => void;
  onEnterComplete: (id: DomainDoorId) => void;
  onContextLost: () => void;
}

/**
 * Client-only WebGL canvas wrapper for the architectural four-door world with DPR cap and viewport pausing.
 */
export default function WorldCanvasInner({
  isDark,
  tier,
  reducedMotion,
  isInViewport,
  hoveredDoor,
  enteringDoor,
  onHoverDoor,
  onSelectDoor,
  onEnterComplete,
  onContextLost,
}: WorldCanvasInnerProps) {
  const touchOffsetRef = useRef({ x: 0, y: 0 });
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);
  const isUnmountingRef = useRef(false);
  const cleanupContextListenerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    isUnmountingRef.current = false;
    return () => {
      isUnmountingRef.current = true;
      cleanupContextListenerRef.current?.();
      cleanupContextListenerRef.current = null;
    };
  }, []);

  const dpr: [number, number] =
    tier === "mobile"
      ? [1, 1.25]
      : tier === "tablet"
      ? [1, 1.5]
      : [1, 1.75];

  const getTouchOffset = useCallback(() => touchOffsetRef.current, []);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      touchOriginRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchOriginRef.current || e.touches.length !== 1) return;
    const dx = (e.touches[0].clientX - touchOriginRef.current.x) / 160;
    const dy = (e.touches[0].clientY - touchOriginRef.current.y) / 160;
    touchOffsetRef.current = {
      x: Math.max(-0.85, Math.min(0.85, dx)),
      y: Math.max(-0.5, Math.min(0.5, -dy)),
    };
  };

  const handleTouchEnd = () => {
    touchOriginRef.current = null;
    touchOffsetRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      className="relative h-full w-full touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <Canvas
        shadows={tier === "desktop"}
        dpr={dpr}
        frameloop={
          enteringDoor
            ? "always"
            : isInViewport && !reducedMotion
            ? "always"
            : "demand"
        }
        camera={{
          position: [0, 1.32, tier === "tablet" ? 7.35 : 6.1],
          fov: 38,
          near: 0.1,
          far: 32,
        }}
        gl={{
          antialias: tier !== "mobile",
          alpha: false,
          powerPreference: "high-performance",
          preserveDrawingBuffer: false,
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (event: Event) => {
            event.preventDefault();
            if (!isUnmountingRef.current) {
              onContextLost();
            }
          };
          canvas.addEventListener("webglcontextlost", handleLost, false);
          cleanupContextListenerRef.current = () => {
            canvas.removeEventListener("webglcontextlost", handleLost, false);
          };
        }}
      >
        <PortfolioWorld
          isDark={isDark}
          tier={tier}
          reducedMotion={reducedMotion}
          hoveredDoor={hoveredDoor}
          enteringDoor={enteringDoor}
          touchOffset={getTouchOffset}
          onHoverDoor={onHoverDoor}
          onSelectDoor={onSelectDoor}
          onEnterComplete={onEnterComplete}
        />
      </Canvas>
    </div>
  );
}
