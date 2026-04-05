"use client";

import { memo, useMemo } from "react";
import { createPortal } from "react-dom";

interface MagnifierLensProps {
  lensSize: number;
  isActive: boolean;
  x: number;
  y: number;
}

function MagnifierLensInner({ lensSize, isActive, x, y }: MagnifierLensProps) {
  const halfLens = lensSize / 2;
  if (!isActive) return null;

  return (
    <div
      className="absolute z-30 pointer-events-none rounded-sm"
      style={{
        left: x - halfLens,
        top: y - halfLens,
        width: lensSize,
        height: lensSize,
        border: "1.5px solid rgba(168,85,247,0.7)",
        boxShadow: "0 0 12px rgba(168,85,247,0.3), inset 0 0 8px rgba(168,85,247,0.1)",
        background: "rgba(168,85,247,0.06)",
        willChange: "transform",
      }}
      data-design-id="magnifier-lens-overlay"
    />
  );
}

export const MagnifierLens = memo(MagnifierLensInner);

interface ImageMagnifierCompareProps {
  beforeImage: string;
  afterImage: string;
  zoomScale?: number;
  lensSize?: number;
  isActive: boolean;
  cursorScreenX: number;
  cursorScreenY: number;
  relX: number;
  relY: number;
  containerWidth: number;
  containerHeight: number;
}

function ImageMagnifierCompareInner({
  beforeImage,
  afterImage,
  zoomScale = 5,
  lensSize = 50,
  isActive,
  cursorScreenX,
  cursorScreenY,
  relX,
  relY,
  containerWidth,
  containerHeight,
}: ImageMagnifierCompareProps) {
  const panelSize = lensSize * zoomScale;
  const halfLens = lensSize / 2;
  const totalPanelWidth = panelSize * 2 + 3;

  const panelPos = useMemo(() => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 720;

    let left: number;
    if (cursorScreenX + halfLens + 24 + totalPanelWidth < vw) {
      left = cursorScreenX + halfLens + 24;
    } else {
      left = cursorScreenX - halfLens - 24 - totalPanelWidth;
    }
    left = Math.max(8, Math.min(vw - totalPanelWidth - 8, left));

    let top = cursorScreenY - panelSize / 2;
    top = Math.max(8, Math.min(vh - panelSize - 8, top));

    return { left, top };
  }, [cursorScreenX, cursorScreenY, panelSize, halfLens, totalPanelWidth]);

  const bgSize = useMemo(
    () => `${containerWidth * zoomScale}px ${containerHeight * zoomScale}px`,
    [containerWidth, containerHeight, zoomScale],
  );

  const bgPosition = useMemo(() => {
    const bgX = -(relX * containerWidth * zoomScale - panelSize / 2);
    const bgY = -(relY * containerHeight * zoomScale - panelSize / 2);
    return `${bgX}px ${bgY}px`;
  }, [relX, relY, containerWidth, containerHeight, zoomScale, panelSize]);

  if (!isActive || typeof document === "undefined") return null;

  const panel = (
    <div
      className="pointer-events-none"
      style={{
        position: "fixed",
        zIndex: 9999,
        left: panelPos.left,
        top: panelPos.top,
        width: totalPanelWidth,
        height: panelSize,
        willChange: "transform",
      }}
      data-design-id="magnifier-zoom-panel"
    >
      <div
        className="w-full h-full rounded-xl overflow-hidden flex"
        style={{
          background: "rgba(10,10,18,0.92)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid rgba(168,85,247,0.25)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(168,85,247,0.15)",
        }}
        data-design-id="magnifier-zoom-panel-inner"
      >
        {/* Before zoomed */}
        <div className="relative overflow-hidden" style={{ width: panelSize, height: panelSize }} data-design-id="magnifier-zoom-before">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${beforeImage})`,
              backgroundSize: bgSize,
              backgroundPosition: bgPosition,
              backgroundRepeat: "no-repeat",
              imageRendering: "auto",
            }}
          />
          <span
            className="absolute bottom-1.5 left-2 text-[9px] uppercase tracking-[0.15em] font-medium px-1.5 py-0.5 rounded"
            style={{ background: "rgba(0,0,0,0.6)", color: "rgba(255,255,255,0.7)" }}
            data-design-id="magnifier-zoom-before-label"
          >
            Original
          </span>
        </div>

        {/* Divider */}
        <div
          className="w-[3px] shrink-0"
          style={{ background: "linear-gradient(to bottom, rgba(168,85,247,0.4), rgba(34,211,238,0.4))" }}
          data-design-id="magnifier-zoom-divider"
        />

        {/* After zoomed */}
        <div className="relative overflow-hidden" style={{ width: panelSize, height: panelSize }} data-design-id="magnifier-zoom-after">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${afterImage})`,
              backgroundSize: bgSize,
              backgroundPosition: bgPosition,
              backgroundRepeat: "no-repeat",
              imageRendering: "auto",
            }}
          />
          <span
            className="absolute bottom-1.5 right-2 text-[9px] uppercase tracking-[0.15em] font-medium px-1.5 py-0.5 rounded"
            style={{ background: "rgba(0,0,0,0.6)", color: "rgba(255,255,255,0.7)" }}
            data-design-id="magnifier-zoom-after-label"
          >
            Painting
          </span>
        </div>
      </div>

      {/* Zoom level indicator */}
      <div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.2em] whitespace-nowrap"
        style={{ color: "rgba(168,85,247,0.5)" }}
        data-design-id="magnifier-zoom-indicator"
      >
        {zoomScale}× zoom
      </div>
    </div>
  );

  return createPortal(panel, document.body);
}

const ImageMagnifierCompare = memo(ImageMagnifierCompareInner);
export default ImageMagnifierCompare;