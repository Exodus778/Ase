import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Mast, Picture } from "../components/Editorial";
import { Arrow } from "../components/Icons";
const email = "hello@asestudio.ng";
export default function Contact({ booking = false }) {
  const [draft, setDraft] = useState("");
  const preview = useRef(null);
  function prepare(event) {
    event.preventDefault();
    setDraft(
      [...new FormData(event.currentTarget)]
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n\n"),
    );
  }
  useEffect(() => {
    if (draft) preview.current.scrollIntoView({ block: "center" });
  }, [draft]);
  const subject = booking ? "Introductory call request" : "Project enquiry";
  return (
    <>
      <Mast
        label="Get in touch"
        title={
          booking ? (
            <>
              Book a <em>call</em>
            </>
          ) : (
            <>
              Let’s <em>talk</em>
            </>
          )
        }
      >
        {booking
          ? "Suggest two times for a 30 minute introduction. We’ll confirm a slot by email."
          : "Tell us what you’re making, when you need it and where we can help."}
      </Mast>
      <div className="contactgrid">
        <div>
          <Picture image="team" />
          <div className="eyebrow">
            Lagos · Monday to Friday, 9am to 5pm WAT
          </div>
          <a className="textlink" href={`mailto:${email}`}>
            {email} <Arrow />
          </a>
          <br />
          <Link
            style={{ fontSize: "17rem" }}
            className="textlink"
            to={booking ? "/contact" : "/book"}
          >
            {booking
              ? "Send a project enquiry"
              : "Request an introductory call"}{" "}
            <Arrow />
          </Link>
        </div>
        <form id="brief" onSubmit={prepare} onChange={() => setDraft("")}>
          <label>
            Your name
            <input
              autoComplete="name"
              name="Name"
              required
              placeholder="Full name"
              maxLength={90}
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              name="Email"
              autoComplete="email"
              required
              placeholder="you@company.com"
            />
          </label>
          <label>
            What do you need?
            <select name="Service">
              <option>Brand strategy & identity</option>
              <option>Art direction</option>
              <option>Packaging & print</option>
              <option>Collaboration</option>
              <option>Other</option>
            </select>
          </label>
          {booking && (
            <label>
              Preferred times and time zone
              <input
                required
                name="Availability"
                placeholder="e.g. Tuesday or Thursday, 2pm WAT"
              />
            </label>
          )}
          <label>
            {booking ? "What would you like to discuss?" : "Project details"}
            <textarea
              required
              name="Message"
              maxLength={1200}
              placeholder="A little about your brand and plans…"
            />
          </label>
          <button className="btn rust">
            Prepare email <Arrow />
          </button>
          <small>
            Review your message here, then send it from your email app.
          </small>
          {draft && (
            <div id="draft" ref={preview} role="status">
              <p className="eyebrow">Draft ready Not sent yet</p>
              <textarea readOnly value={draft} aria-label="Your email draft" />
              <a
                className="textlink"
                href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`}
              >
                Open email app <Arrow />
              </a>
              <small>Or copy the draft and send it to {email}.</small>
            </div>
          )}
        </form>
      </div>
    </>
  );
}
