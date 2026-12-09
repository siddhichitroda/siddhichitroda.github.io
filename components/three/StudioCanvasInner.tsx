"use client";

import { Canvas } from "@react-three/fiber";
import type { TouchEvent } from "react";
import { useCallback, useEffect, useRef } from "react";
import {
  PortfolioScene,
  type StudioRenderTier,
} from "./PortfolioScene";
import type { StudioHotspotId } from "./studioHotspots";

interface StudioCanvasInnerProps {
  isDark: boolean;
  tier: StudioRenderTier;
  reducedMotion: boolean;
  isInViewport: boolean;
  activeHotspot: StudioHotspotId | null;
  onHoverHotspot: (id: StudioHotspotId | null) => void;
  onSelectHotspot: (id: StudioHotspotId) => void;
  onContextLost: () => void;
}

/**
 * Client-only WebGL canvas wrapper with DPR throttling, off-screen frame pausing, and touch-drag support.
 */
export default function StudioCanvasInner({
  isDark,
  tier,
  reducedMotion,
  isInViewport,
  activeHotspot,
  onHoverHotspot,
  onSelectHotspot,
  onContextLost,
}: StudioCanvasInnerProps) {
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
    const dx = (e.touches[0].clientX - touchOriginRef.current.x) / 140;
    const dy = (e.touches[0].clientY - touchOriginRef.current.y) / 140;
    touchOffsetRef.current = {
      x: Math.max(-0.85, Math.min(0.85, dx)),
      y: Math.max(-0.6, Math.min(0.6, -dy)),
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
        frameloop={isInViewport && !reducedMotion ? "always" : "demand"}
        camera={{
          position: [0, 1.48, tier === "mobile" ? 7.05 : 5.65],
          fov: tier === "mobile" ? 36 : 34,
          near: 0.1,
          far: 40,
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
        <PortfolioScene
          isDark={isDark}
          tier={tier}
          reducedMotion={reducedMotion}
          activeHotspot={activeHotspot}
          getTouchOffset={getTouchOffset}
          onHoverHotspot={onHoverHotspot}
          onSelectHotspot={onSelectHotspot}
        />
      </Canvas>
    </div>
  );
}
