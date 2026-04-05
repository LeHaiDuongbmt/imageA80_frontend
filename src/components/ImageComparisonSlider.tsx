"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ImageMagnifierCompare, { MagnifierLens } from "./ImageMagnifierCompare";

interface ImageComparisonSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
  enableMagnifier?: boolean;
  zoomScale?: number;
  lensSize?: number;
}

export default function ImageComparisonSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Original",
  afterLabel = "Painting",
  className = "",
  enableMagnifier = true,
  zoomScale = 5,
  lensSize = 50,
}: ImageComparisonSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const [magnifierActive, setMagnifierActive] = useState(false);
  const [magnifierPos, setMagnifierPos] = useState({ x: 0, y: 0, relX: 0, relY: 0, cw: 0, ch: 0, screenX: 0, screenY: 0 });
  const magRafRef = useRef<number>(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const magnifierEnabled = enableMagnifier && !isTouchDevice;

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(2, Math.min(98, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setMagnifierActive(false);
    updatePosition(e.clientX);
  }, [updatePosition]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    updatePosition(e.touches[0].clientX);
  }, [updatePosition]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      updatePosition(e.touches[0].clientX);
    };
    const handleEnd = () => setIsDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, updatePosition]);

  const handleMagnifierMove = useCallback((e: React.MouseEvent) => {
    if (!magnifierEnabled || isDragging || !innerRef.current) return;
    const rect = innerRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const rX = Math.max(0, Math.min(1, mx / rect.width));
    const rY = Math.max(0, Math.min(1, my / rect.height));

    if (magRafRef.current) cancelAnimationFrame(magRafRef.current);
    magRafRef.current = requestAnimationFrame(() => {
      setMagnifierPos({ x: mx, y: my, relX: rX, relY: rY, cw: rect.width, ch: rect.height, screenX: e.clientX, screenY: e.clientY });
      setMagnifierActive(true);
    });
  }, [magnifierEnabled, isDragging]);

  const handleMagnifierLeave = useCallback(() => {
    if (magRafRef.current) cancelAnimationFrame(magRafRef.current);
    setMagnifierActive(false);
  }, []);

  useEffect(() => {
    return () => {
      if (magRafRef.current) cancelAnimationFrame(magRafRef.current);
    };
  }, []);

  const showMagnifier = magnifierEnabled && magnifierActive && !isDragging;

  return (
    <div
      ref={containerRef}
      className={`relative select-none rounded-2xl cursor-col-resize group ${className}`}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handleMagnifierLeave();
      }}
      data-design-id="image-comparison-slider-wrapper"
    >
      <div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500/40 via-cyan-400/40 to-purple-500/40 transition-opacity duration-500 blur-md ${isHovered || isDragging ? "opacity-100" : "opacity-0"}`}
        data-design-id="slider-glow-border"
      />

      <div
        ref={innerRef}
        className="relative rounded-2xl overflow-hidden"
        onMouseMove={handleMagnifierMove}
        data-design-id="slider-inner-container"
      >
        {/* After image (painting) - full width background */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="block w-full h-auto"
          draggable={false}
          loading="lazy"
          data-design-id="slider-after-image"
        />

        {/* Before image - clipped */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          data-design-id="slider-before-clip"
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="block w-full h-auto"
            draggable={false}
            loading="lazy"
            data-design-id="slider-before-image"
          />
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 z-10"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
          data-design-id="slider-line-container"
        >
          <div
            className={`h-full w-[2px] transition-all duration-150 ${isDragging ? "bg-white shadow-[0_0_16px_rgba(168,85,247,0.8)]" : "bg-white/80"}`}
            data-design-id="slider-line"
          />
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border-2 border-white flex items-center justify-center transition-all duration-200 ${isDragging ? "bg-purple-500/90 scale-110 shadow-[0_0_24px_rgba(168,85,247,0.6)]" : "bg-black/50 backdrop-blur-sm hover:bg-purple-500/70"}`}
            data-design-id="slider-handle"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-white">
              <path d="M7 4L3 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13 4L17 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div
          className={`absolute top-4 left-4 z-20 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase glass transition-opacity duration-300 ${isHovered || isDragging ? "opacity-100" : "opacity-0 sm:opacity-100"}`}
          data-design-id="slider-label-before"
        >
          <span className="text-white/90">{beforeLabel}</span>
        </div>
        <div
          className={`absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase glass transition-opacity duration-300 ${isHovered || isDragging ? "opacity-100" : "opacity-0 sm:opacity-100"}`}
          data-design-id="slider-label-after"
        >
          <span className="text-white/90">{afterLabel}</span>
        </div>

        {/* Magnifier lens (inside overflow-hidden so it clips to image boundary) */}
        {magnifierEnabled && !isDragging && (
          <MagnifierLens
            lensSize={lensSize}
            isActive={magnifierActive}
            x={magnifierPos.x}
            y={magnifierPos.y}
          />
        )}

        {/* Magnifier hint badge */}
        {magnifierEnabled && !magnifierActive && !isDragging && (
          <div
            className={`absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] tracking-wide uppercase glass transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
            data-design-id="slider-magnifier-hint"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="text-purple-300/80">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-white/50">Hover to inspect</span>
          </div>
        )}
      </div>

      {/* Zoom panel (portaled to body via fixed positioning to avoid ancestor overflow clipping) */}
      {magnifierEnabled && !isDragging && (
        <ImageMagnifierCompare
          beforeImage={beforeImage}
          afterImage={afterImage}
          zoomScale={zoomScale}
          lensSize={lensSize}
          isActive={showMagnifier}
          cursorScreenX={magnifierPos.screenX}
          cursorScreenY={magnifierPos.screenY}
          relX={magnifierPos.relX}
          relY={magnifierPos.relY}
          containerWidth={magnifierPos.cw}
          containerHeight={magnifierPos.ch}
        />
      )}
    </div>
  );
}