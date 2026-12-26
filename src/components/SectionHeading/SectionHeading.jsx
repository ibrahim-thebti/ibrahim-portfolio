import "./section-heading.css";

function SectionHeading({ id, first, accent, suffix, accentColor, align }) {
  return (
    <h2
      id={id}
      className={`section-heading section-heading--${accentColor} section-heading--${align}`}
    >
      <span className="section-heading__first">{first}</span>
      {accent && (
        <em className="section-heading__accent">
          {accent}
          {suffix && <span className="section-heading__suffix">{suffix}</span>}
        </em>
      )}
    </h2>
  );
}

export default SectionHeading;
