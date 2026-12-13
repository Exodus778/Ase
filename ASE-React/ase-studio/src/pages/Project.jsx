import { Link, Navigate, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { Mast, Picture, NextLink } from "../components/Editorial";
import { Arrow } from "../components/Icons";
export default function Project() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) return <Navigate replace to="/work" />;
  const project = projects[index],
    next = projects[(index + 1) % projects.length];
  return (
    <>
      <Mast
        label={
          <>
            <Link to="/work">← All work</Link> {project.year}
          </>
        }
        title={project.title}
      >
        {project.summary}
      </Mast>
      <Picture image={slug} className={`casepic ${slug}`} />
      <div className="indexline">
        <span>{project.discipline}</span>
        <span>ÀṢẸ {project.year}</span>
      </div>
      <section className="split">
        <div>
          <div className="eyebrow">Project palette</div>
          <div className="swatches">
            {project.palette.map((color) => (
              <span key={color} title={color} style={{ background: color }} />
            ))}
          </div>
        </div>
        <div>
          <h2 className="sectionTitle">
            The <em>brief</em>
          </h2>
          <div className="copy">
            <p>{project.brief}</p>
            <h3>Design direction</h3>
            <p>{project.direction}</p>
            <p>{project.rollout}</p>
          </div>
          <Link className="textlink" to="/contact">
            Discuss a similar project <Arrow />
          </Link>
        </div>
      </section>
      {slug === "adun" && (
        <div className="grid" style={{ marginBottom: "80rem" }}>
          <Picture image="look" />
          <Picture image="cloth" />
        </div>
      )}
      <NextLink to={`/work/${next.slug}`}>Next project: {next.title}</NextLink>
    </>
  );
}
