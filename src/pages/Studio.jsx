import { Link } from "react-router-dom";
import { Arrow } from "../components/Icons";
import { Mast, NextLink } from "../components/Editorial";
import { services } from "../data/services";
export default function Studio() {
  return (
    <>
      <Mast
        label="Lagos, Nigeria · Established 2019"
        title={
          <>
            The <em>studio</em>
          </>
        }
      >
        We’re ÀṢẸ, an independent team of strategists, designers and art
        directors working from Lagos.
      </Mast>
      <div className="imagebox panorama">
        <img
          src="/images/studio-lagos.webp"
          alt="Two people looking at a monitor together at NESA by Makers in Lagos"
          style={{ objectPosition: "78% 36%" }}
        />
      </div>
      <div className="indexline">
        <span>01 Collaboration</span>
        <span>NESA by Makers &nbsp; · &nbsp; Lagos, NG</span>
      </div>
      <section className="split">
        <div className="eyebrow">About us</div>
        <div>
          <h2 className="sectionTitle">
            We build identities around the things people <em>remember.</em>
          </h2>
          <div className="copy">
            <p>
              ÀṢẸ started in 2019 with a shared table and a small run of printed
              lookbooks for local designers. We still gather around a table to
              begin every project, whether it’s a new label for a bottle or a
              complete identity for an architecture practice.
            </p>
            <p>
              Our core team works alongside photographers, writers, illustrators
              and makers across West Africa. We bring different people into each
              brief, from a bookbinder who understands the weight of a cover to
              a stylist who knows how cloth moves.
            </p>
          </div>
          <Link className="textlink" to="/blog/at-the-table">
            Read about our first meeting <Arrow />
          </Link>
        </div>
      </section>
      <section className="split rule">
        <h2 className="sectionTitle">
          What we <em>do</em>
        </h2>
        <div>
          {services.map(([title, desc], i) => (
            <details key={title} open={i === 0}>
              <summary>{title}</summary>
              <p>{desc}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="split rule">
        <div>
          <h2 className="sectionTitle">
            Our <em>process</em>
          </h2>
          <div
            className="imagebox"
            style={{ marginTop: "32rem", aspectRatio: "5/4" }}
          >
            <img
              src="/images/studio-review.webp"
              alt="A close view of a shared code review at NESA by Makers"
              loading="lazy"
              style={{ objectPosition: "75% center" }}
            />
          </div>
          <div className="indexline">
            <span>02 Review</span>
            <a
              href="https://unsplash.com/@disruptxn"
              target="_blank"
              rel="noreferrer"
            >
              Photos: @disruptxn ↗
            </a>
          </div>
        </div>
        <div className="copy">
          <b>01 &nbsp; Listen</b>
          <p>
            We meet the people behind the brand, look at what they already make
            and agree on a written brief.
          </p>
          <b>02 &nbsp; Make</b>
          <p>
            We test ideas on the things your audience will actually see, from a
            shelf label to a shop sign. You join us for the review.
          </p>
          <b>03 &nbsp; Launch</b>
          <p>
            We deliver the artwork, templates and guidelines, walk your team
            through them and stay involved for the first rollout.
          </p>
        </div>
      </section>
      <NextLink to="/work">Explore our work</NextLink>
    </>
  );
}
