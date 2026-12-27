import { useEffect, useRef, useState } from "react";
import Lanyard from "./Lanyard";
import front from "../../images/lanyard/front.png";
import back from "../../images/lanyard/back.png";
import strapDark from "../../images/lanyard/strap-dark.png";
import strapLight from "../../images/lanyard/strap-light.png";

const readTheme = () => document.documentElement.dataset.theme;

function IdLanyard() {
  const [theme, setTheme] = useState(readTheme);
  const slotRef = useRef(null);
  const [anchor, setAnchor] = useState(null);

  // Hang the badge above its grid column, although the canvas spans the section.
  useEffect(() => {
    const slot = slotRef.current;
    const section = slot.closest("section");
    const measure = () => {
      const s = slot.getBoundingClientRect();
      const a = section.getBoundingClientRect();
      setAnchor((s.left + s.width / 2 - a.left) / a.width);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(slot);
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const isLight = theme === "light";

  return (
    <div className="hero-lanyard" ref={slotRef}>
      <div className="hero-lanyard-layer">
        {anchor !== null && (
          <Lanyard
            anchor={anchor}
            frontImage={front}
            backImage={back}
            strapImage={isLight ? strapLight : strapDark}
            metal={isLight ? "graphite" : "gold"}
            size={0.52}
            cornerRadius={0.2}
          />
        )}
      </div>
    </div>
  );
}

export default IdLanyard;
