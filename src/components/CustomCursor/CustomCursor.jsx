import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./customCursor.css";

const interactiveSelector = "a, button, [role='button']";
const draggableSelector = [
  "[data-cursor='drag']",
  "[draggable='true']",
  ".id-card",
  ".certificate-card--active",
].join(", ");
const textFieldSelector =
  "input:not([type='button']):not([type='submit']):not([type='reset']), textarea, select, [contenteditable='true']";

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (!finePointer.matches) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const moveRingX = gsap.quickTo(ring, "x", {
      duration: 0.2,
      ease: "power3.out",
    });
    const moveRingY = gsap.quickTo(ring, "y", {
      duration: 0.2,
      ease: "power3.out",
    });
    const moveMagnets = new WeakMap();
    let activeMagnet = null;
    let enabled = false;
    let focusedTextField = false;
    let hasMoved = false;
    let isHoveringInteractive = false;
    let motionEnabled = !reducedMotion.matches;

    const clearMagnet = () => {
      if (!activeMagnet) return;
      const setters = moveMagnets.get(activeMagnet);
      setters?.x(0);
      setters?.y(0);
      activeMagnet = null;
    };

    const updateTarget = (target) => {
      const textField =
        target instanceof Element ? target.closest(textFieldSelector) : null;
      if (textField || focusedTextField) {
        enabled = false;
        document.body.classList.remove("has-custom-cursor");
        ring.classList.remove("cursor-visible");
        dot.classList.remove("cursor-visible");
        ring.dataset.label = "";
        clearMagnet();
        return;
      }

      enabled = true;
      document.body.classList.add("has-custom-cursor");
      ring.classList.add("cursor-visible");
      dot.classList.add("cursor-visible");

      const element = target instanceof Element ? target : null;
      const draggable = element?.closest(draggableSelector);
      const interactive = element?.closest(interactiveSelector);
      ring.dataset.label = draggable ? "Drag" : "";
      const nextHoverState = Boolean(interactive || draggable);
      if (isHoveringInteractive !== nextHoverState) {
        isHoveringInteractive = nextHoverState;
        ring.classList.toggle("cursor-hover", isHoveringInteractive);
        gsap.to(ring, {
          scale: isHoveringInteractive ? 1.55 : 1,
          duration: 0.18,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      const magnet =
        !draggable && interactive instanceof HTMLElement ? interactive : null;
      if (activeMagnet !== magnet) clearMagnet();
      activeMagnet = magnet;

      if (magnet) {
        let setters = moveMagnets.get(magnet);
        if (!setters) {
          setters = {
            x: gsap.quickTo(magnet, "x", {
              duration: 0.22,
              ease: "power2.out",
            }),
            y: gsap.quickTo(magnet, "y", {
              duration: 0.22,
              ease: "power2.out",
            }),
          };
          moveMagnets.set(magnet, setters);
        }
        const bounds = magnet.getBoundingClientRect();
        setters.x(
          Math.max(
            -4,
            Math.min(
              4,
              (eventPosition.x - bounds.left - bounds.width / 2) * 0.08,
            ),
          ),
        );
        setters.y(
          Math.max(
            -4,
            Math.min(
              4,
              (eventPosition.y - bounds.top - bounds.height / 2) * 0.08,
            ),
          ),
        );
      }
    };

    const eventPosition = { x: 0, y: 0 };
    const handlePointerMove = (event) => {
      if (
        !motionEnabled ||
        !finePointer.matches ||
        event.pointerType !== "mouse"
      ) {
        return;
      }
      eventPosition.x = event.clientX;
      eventPosition.y = event.clientY;
      gsap.set(dot, { x: event.clientX, y: event.clientY });
      if (hasMoved) {
        moveRingX(event.clientX);
        moveRingY(event.clientY);
      } else {
        gsap.set(ring, { x: event.clientX, y: event.clientY });
        hasMoved = true;
      }
      updateTarget(event.target);
    };

    const handlePointerDown = (event) => {
      if (!enabled || event.pointerType !== "mouse") return;
      gsap.set(ring, { scale: 0.72 });
    };

    const handlePointerUp = () => {
      if (enabled) {
        gsap.to(ring, {
          scale: ring.classList.contains("cursor-hover") ? 1.55 : 1,
          duration: 0.18,
          ease: "back.out(2)",
          overwrite: "auto",
        });
      }
    };

    const handlePointerLeave = () => {
      enabled = false;
      isHoveringInteractive = false;
      document.body.classList.remove("has-custom-cursor");
      ring.classList.remove("cursor-visible", "cursor-hover");
      dot.classList.remove("cursor-visible");
      ring.dataset.label = "";
      clearMagnet();
      gsap.to(ring, { scale: 1, duration: 0.15, overwrite: "auto" });
    };

    const handlePreferenceChange = () => {
      motionEnabled = !reducedMotion.matches && finePointer.matches;
      if (!motionEnabled) handlePointerLeave();
    };

    const handleFocusIn = (event) => {
      if (
        event.target instanceof Element &&
        event.target.matches(textFieldSelector)
      ) {
        focusedTextField = true;
        handlePointerLeave();
      }
    };

    const handleFocusOut = (event) => {
      if (
        event.target instanceof Element &&
        event.target.matches(textFieldSelector)
      ) {
        focusedTextField = false;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("blur", handlePointerLeave);
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    reducedMotion.addEventListener("change", handlePreferenceChange);
    finePointer.addEventListener("change", handlePreferenceChange);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handlePointerLeave);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      reducedMotion.removeEventListener("change", handlePreferenceChange);
      finePointer.removeEventListener("change", handlePreferenceChange);
      document.body.classList.remove("has-custom-cursor");
      gsap.killTweensOf([dot, ring]);
      clearMagnet();
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span ref={ringRef} className="custom-cursor-ring" data-label="" />
      <span ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}

export default CustomCursor;
