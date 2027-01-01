import BrandMark from "./BrandMark";
import "./brand.css";

function Brand({ className = "" }) {
  return (
    <a
      className={`brand ${className}`}
      href="#home"
      aria-label="Ibrahim Thebti, home"
    >
      <BrandMark />
      <span className="brand-name">Ibrahim Thebti</span>
    </a>
  );
}

export default Brand;
