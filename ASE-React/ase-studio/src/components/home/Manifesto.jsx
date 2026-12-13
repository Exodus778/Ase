import { Fragment, useRef } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../Icons";
function Line({ text }) {
  return (
    <span className="line">
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span>{word}</span>
        </Fragment>
      ))}
    </span>
  );
}
export default function Manifesto() {
  const section = useRef(null);
  return (
    <>
      <div className="barwrap">
        <div className="bar wide">
          <span>
            EST <span className="muted">2019</span>
          </span>
          <button
            className="scroll"
            onClick={() => section.current.scrollIntoView()}
          >
            SCROLL DOWN{" "}
            <i>
              <Arrow />
            </i>
          </button>
          <span className="muted">MADE IN LAGOS</span>
        </div>
      </div>
      <section ref={section} id="studio">
        <h2 className="statement">
          <Line text="We believe the future of design is" />{" "}
          <Line text="rooted in identity. We bring culture," />{" "}
          <Line text="strategy and imagination together" />{" "}
          <Line text="to build African brands that belong" />{" "}
          <Line text="on the global stage." />
        </h2>
        <p className="sub">
          Brand strategy, visual identity and art direction.
          <br />
          <span className="muted">Rooted in culture. Built for the world.</span>
        </p>
        <Link className="homeabout" to="/studio">
          About our studio <Arrow />
        </Link>
      </section>
    </>
  );
}
