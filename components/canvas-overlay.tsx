"use client";

import { useEffect } from "react";
import { renderCanvas, stopCanvas } from "@/components/ui/canvas";
import { cn } from "@/lib/utils";

interface CanvasOverlayProps {
  canvasId?: string;
  className?: string;
}

export function CanvasOverlay({ canvasId = "canvas", className }: CanvasOverlayProps) {
  useEffect(() => {
    renderCanvas(canvasId);

    return () => {
      stopCanvas();
    };
  }, [canvasId]);

  return <canvas id={canvasId} className={cn("pointer-events-none absolute inset-0", className)} />;
}

