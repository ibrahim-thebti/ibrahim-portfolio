import { useCallback, useEffect, useRef } from "react";
import BrandMark from "../Brand/BrandMark";
import "./loader.css";

function Loader({ onSkip }) {
  const skippedRef = useRef(false);

  const skip = useCallback(() => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    onSkip();
  }, [onSkip]);

  useEffect(() => {
    const handleKeyDown = () => skip();
    window.addEventListener("keydown", handleKeyDown, { once: true });
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [skip]);

  useEffect(() => {
    const bodyOverflow = document.body.style.overflow;
    const bodyPaddingRight = document.body.style.paddingRight;
    const rootOverflow = document.documentElement.style.overflow;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const currentPaddingRight = Number.parseFloat(
      window.getComputedStyle(document.body).paddingRight,
    );

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${
        currentPaddingRight + scrollbarWidth
      }px`;
    }

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.body.style.paddingRight = bodyPaddingRight;
      document.documentElement.style.overflow = rootOverflow;
    };
  }, []);

  const name = "Ibrahim Thebti";

  return (
    <div
      className="loader-overlay"
      role="status"
      aria-label="Loading Ibrahim Thebti portfolio"
      onClick={skip}
    >
      <div className="loader-content">
        <BrandMark className="loader-mark" />
        <p className="loader-name" aria-hidden="true">
          {Array.from(name).map((letter, index) => (
            <span className="loader-name-letter" key={`${letter}-${index}`}>
              {letter === " " ? "\u00a0" : letter}
            </span>
          ))}
        </p>
        <span className="loader-sr-name">{name}</span>
      </div>
      <button
        className="loader-skip"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          skip();
        }}
      >
        Skip intro
      </button>
    </div>
  );
}

export default Loader;
