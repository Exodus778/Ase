import { Link } from "react-router-dom";
import { Arrow } from "./Icons";
const alt = {
  team: "Designers at work around our studio table",
  omi: "Cobalt OMI bottle surrounded by rippled reflections",
  ile: "Cloth bound Ilé Forma monograph",
  ori: "Amber ORÍ bottle with a sculpted wood cap",
  adun: "A portrait in a burgundy woven cap",
  cloth: "Detail of a woven textile",
  look: "Structured jacket in rust and black",
};
export function Picture({ image, className = "", zoom = false }) {
  return (
    <div className={`imagebox ${className}`}>
      <img src={`/images/${image}.webp`} alt={alt[image]} />
      {zoom && (
        <span className="round">
          <Arrow />
        </span>
      )}
    </div>
  );
}
export function NextLink({ to, children }) {
  return (
    <Link to={to} className="row next">
      {children}
      <span className="nudge">
        <Arrow />
      </span>
    </Link>
  );
}
export function Mast({ label, title, children }) {
  return (
    <header className="row mast">
      <div>
        <div className="eyebrow">{label}</div>
        <h1>{title}</h1>
      </div>
      <p>{children}</p>
    </header>
  );
}
export function Tile({ to, image, title, tag, children }) {
  return (
    <Link className="tilelink" to={to}>
      <Picture image={image} zoom />
      <div className="row">
        <strong>{title}</strong>
        <span className="tag">{tag}</span>
      </div>
      <p>{children}</p>
    </Link>
  );
}
