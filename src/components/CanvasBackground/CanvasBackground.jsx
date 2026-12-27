import { useEffect, useRef } from "react";
import "./canvasBackground.css";

function toRgba(color, alpha) {
  const hex = color.replace(
    /^#([a-f\d])([a-f\d])([a-f\d])$/i,
    "#$1$1$2$2$3$3",
  );
  const values = hex.match(/[a-f\d]{2}/gi)?.map((value) =>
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
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let gridColor;
    let gridFadeColor;
    let primaryGlow;
    let secondaryGlow;
    let glowComposite;
    let lightMode = false;
    let edgeColor;
    let particleColor;
    let particles = [];
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let targetX = pointerX;
    let targetY = pointerY;
    let touchOriginX = pointerX;
    let touchOriginY = pointerY;
    let lastTouchTime = 0;
    let isTouch = false;

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      lightMode = document.documentElement.dataset.theme === "light";
      gridColor = toRgba(
        styles.getPropertyValue("--canvas-grid-color").trim(),
        Number.parseFloat(styles.getPropertyValue("--canvas-grid-opacity")),
      );
      gridFadeColor = toRgba(
        styles.getPropertyValue("--canvas-grid-color").trim(),
        Number.parseFloat(
          styles.getPropertyValue("--canvas-grid-fade-opacity"),
        ),
      );
      primaryGlow = toRgba(
        styles.getPropertyValue("--canvas-glow-primary").trim(),
        Number.parseFloat(
          styles.getPropertyValue("--canvas-glow-primary-opacity"),
        ),
      );
      secondaryGlow = toRgba(
        styles.getPropertyValue("--canvas-glow-secondary").trim(),
        Number.parseFloat(
          styles.getPropertyValue("--canvas-glow-secondary-opacity"),
        ),
      );
      glowComposite = styles
        .getPropertyValue("--canvas-glow-composite")
        .trim();
      edgeColor = toRgba(
        styles.getPropertyValue("--canvas-edge-color").trim(),
        Number.parseFloat(styles.getPropertyValue("--canvas-edge-opacity")),
      );
      particleColor = styles.getPropertyValue("--canvas-particle-color").trim();
    };

    const resetParticles = () => {
      const count = window.matchMedia("(max-width: 750px)").matches ? 25 : 60;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.5 + Math.random(),
        opacity: 0.15 + Math.random() * 0.2,
        rise: 0.08 + Math.random() * 0.14,
        drift: 0.04 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (lightMode) {
        resetParticles();
      }
      draw();
    };

    const drawGlow = (x, y, radius, color) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, "transparent");
      context.fillStyle = gradient;
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };

    const drawGrid = () => {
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
    };

    const drawLightScene = () => {
      context.lineWidth = 1;
      const centerX = width / 2;
      const centerY = height / 2;
      const gridFade = context.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        Math.hypot(centerX, centerY),
      );
      gridFade.addColorStop(0, gridColor);
      gridFade.addColorStop(0.62, gridColor);
      gridFade.addColorStop(1, gridFadeColor);
      context.strokeStyle = gridFade;
      drawGrid();

      context.save();
      context.translate(centerX, centerY);
      context.scale(centerX, centerY);
      const vignette = context.createRadialGradient(
        0,
        0,
        0,
        0,
        0,
        Math.SQRT2,
      );
      vignette.addColorStop(0.55, "rgba(0, 0, 0, 0)");
      vignette.addColorStop(0.82, "rgba(0, 0, 0, 0.025)");
      vignette.addColorStop(1, edgeColor);
      context.fillStyle = vignette;
      context.fillRect(-1, -1, 2, 2);
      context.restore();

      particles.forEach((particle) => {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = toRgba(particleColor, particle.opacity);
        context.fill();
      });
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      if (lightMode) {
        drawLightScene();
        return;
      }

      context.lineWidth = 1;
      context.strokeStyle = gridColor;
      drawGrid();
      context.globalCompositeOperation = glowComposite;
      drawGlow(pointerX, pointerY, Math.max(width, height) * 0.48, primaryGlow);
      drawGlow(
        width - pointerX * 0.55,
        height - pointerY * 0.55,
        Math.max(width, height) * 0.38,
        secondaryGlow,
      );
      context.globalCompositeOperation = "source-over";
    };

    const updateParticles = (time) => {
      particles.forEach((particle) => {
        const dx = particle.x - targetX;
        const dy = particle.y - targetY;
        const distance = Math.hypot(dx, dy);
        const repel = distance < 120 ? ((120 - distance) / 120) * 0.15 : 0;
        const direction = distance || 1;

        particle.x +=
          Math.sin(time * 0.00045 + particle.phase) * particle.drift +
          (dx / direction) * repel;
        particle.y += -particle.rise + (dy / direction) * repel;

        if (particle.y < -2) {
          particle.y = height + 2;
          particle.x = Math.random() * width;
        }
        if (particle.x < -2) particle.x = width + 2;
        if (particle.x > width + 2) particle.x = -2;
      });
    };

    const animate = (time) => {
      if (isTouch && time - lastTouchTime > 500) {
        targetX =
          touchOriginX + Math.sin(time * 0.00022) * Math.min(width * 0.09, 54);
        targetY =
          touchOriginY + Math.cos(time * 0.00017) * Math.min(height * 0.08, 46);
      }

      if (lightMode) {
        updateParticles(time);
      } else {
        pointerX += (targetX - pointerX) * 0.035;
        pointerY += (targetY - pointerY) * 0.035;
      }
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

    const themeObserver = new MutationObserver(() => {
      const previousLightMode = lightMode;
      readThemeColors();
      if (lightMode && !previousLightMode) {
        resetParticles();
      }
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    readThemeColors();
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
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="canvas-background" aria-hidden="true" />;
}

export default CanvasBackground;
