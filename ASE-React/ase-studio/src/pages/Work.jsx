import { useState } from "react";
import { projects } from "../data/projects";
import { Mast, Tile } from "../components/Editorial";
const categories = ["All work", "Identity", "Packaging", "Art Direction"];
export default function Work() {
  const [filter, setFilter] = useState(categories[0]);
  const filtered = projects.filter(
    (project) =>
      filter === categories[0] || project.discipline.includes(filter),
  );
  return (
    <>
      <Mast
        label="Portfolio 2025 to 2026"
        title={
          <>
            Selected <em>work</em>
          </>
        }
      >
        Four projects across fragrance, hospitality, architecture and fashion.
        Explore the thinking behind each one.
      </Mast>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((name) => (
          <button
            key={name}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid">
        {filtered.map((p) => (
          <Tile
            key={p.slug}
            to={`/work/${p.slug}`}
            image={p.slug}
            title={p.title}
            tag={p.year}
          >
            {p.discipline}
          </Tile>
        ))}
      </div>
    </>
  );
}
