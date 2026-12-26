import { useEffect, useRef } from "react";
import "./canvasBackground.css";

function toRgba(color, alpha) {
  const values = color.match(/[a-f\d]{2}/gi)?.map((value) =>
    Number.parseInt(value, 16),
  );

  if (!values || values.length < 3) {
    throw new Error(`Unsupported canvas color: ${color}`);
  }

  return `rgba(${values[0]}, ${values[1]}, ${values[2]}, ${alpha})`;
}

function CanvasBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      throw new Error("The canvas background requires a 2D rendering context.");
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const pink = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-pink")
      .trim();
    const gold = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-gold")
      .trim();
    const pinkGlow = toRgba(pink, 0.16);
    const goldGlow = toRgba(gold, 0.13);
    const gridColor = toRgba(pink, 0.055);

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let targetX = pointerX;
    let targetY = pointerY;
    let touchOriginX = pointerX;
    let touchOriginY = pointerY;
    let lastTouchTime = 0;
    let isTouch = false;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw();
    };

    const drawGlow = (x, y, radius, color) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.fillStyle = gradient;
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;
      context.strokeStyle = gridColor;

      const gridSize = 40;
      for (let x = 0; x <= width; x += gridSize) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      context.globalCompositeOperation = "screen";
      drawGlow(pointerX, pointerY, Math.max(width, height) * 0.48, pinkGlow);
      drawGlow(
        width - pointerX * 0.55,
        height - pointerY * 0.55,
        Math.max(width, height) * 0.38,
        goldGlow,
      );
      context.globalCompositeOperation = "source-over";
    };

    const animate = (time) => {
      if (isTouch && time - lastTouchTime > 500) {
        targetX =
          touchOriginX + Math.sin(time * 0.00022) * Math.min(width * 0.09, 54);
        targetY =
          touchOriginY + Math.cos(time * 0.00017) * Math.min(height * 0.08, 46);
      }

      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      draw();
      frameId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (!reducedMotion && !document.hidden && frameId === 0) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const stop = () => {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      isTouch = event.pointerType === "touch";

      if (isTouch) {
        touchOriginX = targetX;
        touchOriginY = targetY;
        lastTouchTime = performance.now();
      }

      if (reducedMotion) {
        pointerX = targetX;
        pointerY = targetY;
        draw();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="canvas-background" aria-hidden="true" />;
}

export default CanvasBackground;
