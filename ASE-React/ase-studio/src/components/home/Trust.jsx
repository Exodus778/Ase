function Leaves() {
  return Array.from({ length: 10 }, (_, i) => {
    const t = i / 10,
      x = 55 * (1 - t) ** 2 - 14 * t * (1 - t) + 29 * t * t,
      y = 85 * (1 - t) ** 2 + 120 * t * (1 - t) + 9 * t * t,
      angle = (Math.atan2(122 * t - 62, -25 - 26 * t) * 180) / Math.PI;
    return [-1, 1].map((d) => (
      <path
        key={`${i}-${d}`}
        transform={`translate(${x} ${y}) rotate(${angle + d * 38})`}
        d="M0 0Q-5-7 0-14Q5-7 0 0"
      />
    ));
  });
}
export default function Trust() {
  return (
    <section id="trust">
      <div className="panel">
        <div className="intro">
          <h2>
            Trusted by
            <br />
            independent
            <br />
            brands and
            <br />
            founders
          </h2>
          <p>
            From a fragrance house in Lagos to a fashion
            <br />
            label in Accra, we work with founders to tell
            <br />
            the stories behind their products.
          </p>
          <svg className="tile" viewBox="0 0 40 40">
            <path
              d="M20 0v40M0 20h40M6 6l28 28M6 34 34 6"
              stroke="white"
              strokeWidth="6"
            />
          </svg>
          <svg className="tile" viewBox="0 0 40 40">
            <circle cx="10" cy="10" r="8" />
            <circle cx="30" cy="10" r="8" />
            <circle cx="10" cy="30" r="8" />
            <circle cx="30" cy="30" r="8" />
          </svg>
        </div>
        <article className="card people">
          <div className="avatars">
            {Array.from({ length: 8 }, (_, i) => (
              <img key={i} src={`/images/avatar-${i + 1}.webp`} alt="" />
            ))}
          </div>
          <div>
            <div className="num">
              <span data-end="24">24</span>+
            </div>
            <p>Creative Collaborators</p>
          </div>
        </article>
        <article className="card awards">
          <div>
            <div className="num">
              <span data-end="10">10</span>+
            </div>
            <p>Industry Awards</p>
          </div>
          <div className="awardBottom">
            <svg
              className="badge"
              viewBox="0 0 140 90"
              role="img"
              aria-label="Best Design Studio 2026"
            >
              <g id="branch">
                <path d="M55 85Q-7 60 29 9" stroke="white" fill="none" />
                <Leaves />
              </g>
              <use href="#branch" transform="translate(140 0) scale(-1 1)" />
              <g textAnchor="middle" fontSize="11" fontWeight="700">
                <text x="70" y="24">
                  BEST
                </text>
                <text x="70" y="37">
                  DESIGN
                </text>
                <text x="70" y="50">
                  STUDIO
                </text>
                <text x="70" y="67" fontSize="14">
                  2026
                </text>
              </g>
            </svg>
            Recognised for brand strategy
            <br />
            and creative excellence.
          </div>
        </article>
        <div className="card portrait">
          <img
            src="/images/cloth.webp"
            alt="Detail of the woven textile from our studio campaign"
          />
        </div>
      </div>
    </section>
  );
}
