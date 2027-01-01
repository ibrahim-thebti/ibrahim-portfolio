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

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let reducedMotion = motionPreference.matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let gridColor;
    let gridFadeColor;
    let primaryGlow;
    let secondaryGlow;
    let glowComposite;
    let pulseColor;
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
    let isMobile = false;
    let ripple = null;
    let pulse = null;
    let nextPulseAt = 0;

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
      primaryGlow = lightMode
        ? "rgba(255, 45, 120, 0.035)"
        : toRgba(
            styles.getPropertyValue("--canvas-glow-primary").trim(),
            Number.parseFloat(
              styles.getPropertyValue("--canvas-glow-primary-opacity"),
            ),
          );
      secondaryGlow = lightMode
        ? "rgba(255, 184, 0, 0.028)"
        : toRgba(
            styles.getPropertyValue("--canvas-glow-secondary").trim(),
            Number.parseFloat(
              styles.getPropertyValue("--canvas-glow-secondary-opacity"),
            ),
          );
      glowComposite = lightMode
        ? "source-over"
        : styles.getPropertyValue("--canvas-glow-composite").trim();
      pulseColor = lightMode ? "#ffb800" : "#ffffff";
      edgeColor = toRgba(
        styles.getPropertyValue("--canvas-edge-color").trim(),
        Number.parseFloat(styles.getPropertyValue("--canvas-edge-opacity")),
      );
      particleColor = styles.getPropertyValue("--canvas-particle-color").trim();
    };

    const resetParticles = () => {
      const count = isMobile ? 18 : 60;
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
      isMobile = width <= 750 || coarsePointer.matches;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (lightMode) {
        resetParticles();
      }
      draw(performance.now());
    };

    const drawGlow = (x, y, radius, color) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, "transparent");
      context.fillStyle = gradient;
      context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };

    const getWarpedPoint = (x, y, time) => {
      let offsetX = 0;
      let offsetY = 0;
      const dx = x - pointerX;
      const dy = y - pointerY;
      const distance = Math.hypot(dx, dy);
      const radius = isMobile ? 105 : 145;

      if (distance > 0 && distance < radius) {
        const falloff = (1 - distance / radius) ** 2;
        const strength = (isMobile ? 4 : 7) * falloff;
        offsetX += (dx / distance) * strength;
        offsetY += (dy / distance) * strength;
      }

      if (ripple) {
        const elapsed = time - ripple.start;
        const progress = elapsed / 1300;
        if (progress < 1) {
          const rippleDistance = Math.hypot(x - ripple.x, y - ripple.y);
          const waveDistance = elapsed * 0.2;
          const wave = Math.max(
            0,
            1 - Math.abs(rippleDistance - waveDistance) / 22,
          );
          const fade = 1 - progress;
          const direction = rippleDistance || 1;
          const rippleStrength = wave * fade * 2.8;
          offsetX += ((x - ripple.x) / direction) * rippleStrength;
          offsetY += ((y - ripple.y) / direction) * rippleStrength;
        }
      }

      return [x + offsetX, y + offsetY];
    };

    const drawGrid = (time) => {
      const gridSize = 40;
      const sampleSize = isMobile ? 16 : 12;

      context.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        for (let y = 0; y <= height; y += sampleSize) {
          const [warpedX, warpedY] = getWarpedPoint(x, y, time);
          if (y === 0) context.moveTo(warpedX, warpedY);
          else context.lineTo(warpedX, warpedY);
        }
        context.stroke();
        context.beginPath();
      }

      for (let y = 0; y <= height; y += gridSize) {
        for (let x = 0; x <= width; x += sampleSize) {
          const [warpedX, warpedY] = getWarpedPoint(x, y, time);
          if (x === 0) context.moveTo(warpedX, warpedY);
          else context.lineTo(warpedX, warpedY);
        }
        context.stroke();
        context.beginPath();
      }
    };

    const drawLightScene = (time) => {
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
      drawGrid(time);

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

    const drawPulse = (time) => {
      if (!pulse) return;
      const progress = Math.min((time - pulse.start) / pulse.duration, 1);
      const position = progress * (pulse.vertical ? height : width);
      const x = pulse.vertical ? pulse.coordinate : position;
      const y = pulse.vertical ? position : pulse.coordinate;
      const alpha = Math.sin(progress * Math.PI) * 0.34;

      context.save();
      context.globalCompositeOperation = lightMode ? "source-over" : "screen";
      drawGlow(x, y, isMobile ? 10 : 14, toRgba(pulseColor, alpha * 0.45));
      context.beginPath();
      context.arc(x, y, isMobile ? 1.2 : 1.7, 0, Math.PI * 2);
      context.fillStyle = toRgba(pulseColor, alpha);
      context.fill();
      context.restore();
    };

    const draw = (time = performance.now()) => {
      context.clearRect(0, 0, width, height);
      if (lightMode) {
        drawLightScene(time);
      } else {
        context.lineWidth = 1;
        context.strokeStyle = gridColor;
        drawGrid(time);
      }

      context.globalCompositeOperation = glowComposite;
      drawGlow(
        pointerX,
        pointerY,
        Math.max(width, height) * (lightMode ? 0.3 : 0.48),
        primaryGlow,
      );
      drawGlow(
        width - pointerX * 0.55,
        height - pointerY * 0.55,
        Math.max(width, height) * (lightMode ? 0.24 : 0.38),
        secondaryGlow,
      );
      context.globalCompositeOperation = "source-over";
      drawPulse(time);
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

      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      if (lightMode) updateParticles(time);

      if (!pulse && time >= nextPulseAt) {
        const gridSize = 40;
        const vertical = Math.random() < 0.5;
        const dimension = vertical ? width : height;
        pulse = {
          vertical,
          coordinate:
            Math.floor((Math.random() * dimension) / gridSize) * gridSize,
          start: time,
          duration: isMobile ? 2200 : 1800,
        };
      }
      if (pulse && time - pulse.start >= pulse.duration) {
        pulse = null;
        nextPulseAt = time + (isMobile ? 6500 : 4200);
      }
      if (ripple && time - ripple.start >= 1300) ripple = null;

      draw(time);
      frameId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (!reducedMotion && !document.hidden && frameId === 0) {
        if (!nextPulseAt) {
          nextPulseAt = performance.now() + (isMobile ? 3600 : 2800);
        }
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const stop = () => {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const handlePointerMove = (event) => {
      if (reducedMotion) return;

      targetX = event.clientX;
      targetY = event.clientY;
      isTouch = event.pointerType === "touch";

      if (isTouch) {
        touchOriginX = targetX;
        touchOriginY = targetY;
        lastTouchTime = performance.now();
      }
    };

    const handlePointerDown = (event) => {
      if (reducedMotion) return;
      ripple = {
        x: event.clientX,
        y: event.clientY,
        start: performance.now(),
      };
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handleMotionPreferenceChange = () => {
      reducedMotion = motionPreference.matches;
      if (reducedMotion) {
        stop();
        ripple = null;
        pulse = null;
        draw();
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
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
    start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="canvas-background" aria-hidden="true" />;
}

export default CanvasBackground;
