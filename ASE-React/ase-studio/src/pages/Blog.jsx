import { Link } from "react-router-dom";
import { posts } from "../data/posts";
import { Mast, Picture, Tile } from "../components/Editorial";
import { Arrow } from "../components/Icons";
export default function Blog() {
  const [featured, ...others] = posts;
  return (
    <>
      <Mast
        label="Blog field notes"
        title={
          <>
            Studio <em>journal</em>
          </>
        }
      >
        Observations from the studio, notes from set and the decisions behind
        our work.
      </Mast>
      <Link className="feature" to={`/blog/${featured.slug}`}>
        <Picture image={featured.image} />
        <article>
          <div className="eyebrow">Featured {featured.date}</div>
          <div>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
          </div>
          <span className="textlink">
            Read story <Arrow />
          </span>
        </article>
      </Link>
      <div className="grid">
        {others.map((p) => (
          <Tile
            key={p.slug}
            to={`/blog/${p.slug}`}
            title={p.title}
            image={p.image}
            tag="↗"
          >
            {p.category} {p.date}
          </Tile>
        ))}
      </div>
    </>
  );
}
