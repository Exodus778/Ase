import { Link } from "react-router-dom";
import { Navigation } from "../Navigation";
import { Arrow, Mark } from "../Icons";
export default function Hero({ openMenu }) {
  return (
    <section id="home">
      <div className="stage">
        <div className="scene">
          <img
            className="photo"
            alt="A woman in a sculptural rust and black woven jacket with a braided updo"
            src="/images/look.webp"
          />
          <button
            className="plate wide rise"
            aria-label="Open ÀṢẸ menu"
            onClick={openMenu}
          >
            <Mark />
            <span className="wordmark">ÀṢẸ</span>
            <small>
              CREATIVE
              <br />
              STUDIO
            </small>
            <span className="burger"></span>
          </button>
          <div className="brands rise">
            <span>
              <svg viewBox="0 0 24 24">
                <path d="M0 19 8 4h5L5 19zm7 0L15 4h5l-8 15zm7 0 6-11 3 5-3 6z" />
              </svg>
              OMI
            </span>
            <span>
              <svg viewBox="0 0 24 24">
                <path d="M1 12 12 1v11l11-7v9l-11 9V13L1 20z" />
              </svg>
              Adùn
            </span>
            <span>
              <svg viewBox="0 0 24 24">
                <path d="M12 0 15 9 24 12 15 15 12 24 9 15 0 12 9 9Z" />
              </svg>
              Ilé Forma
            </span>
          </div>
        </div>
        <Navigation />
        <div className="date rise">
          Lagos, Nigeria
          <br />
          6°27′ N &nbsp; 3°23′ E
        </div>
        <Link
          className="contact btn rise"
          to="/contact"
          aria-label="Contact Us"
        >
          <span>Contact Us</span>
          <Arrow />
        </Link>
        <h1>
          <span>
            <b>NEW</b>
          </span>{" "}
          <span>
            <b>CULTURE</b>
          </span>
        </h1>
        <span className="year rise">(’26)</span>
        <div className="about rise">
          <i className="dot"></i>(ABOUT)
          <p>
            A Lagos creative studio building African
            <br />
            brands for a global audience.
          </p>
        </div>
        <Link className="book btn rise" to="/work">
          Explore Our Work <Arrow />
        </Link>
        <div className="stats rise">
          <article>
            <div>
              <div className="num">
                <span data-end="48">48</span>+
              </div>
              Brand Partners
            </div>
            <div className="marks">
              <span>
                <b>✳</b>Arovi
              </span>
              <span>
                <b>◒</b>Orí
              </span>
              <span>
                <b>◩</b>Adùn
              </span>
              <span>
                <b>◉</b>Omi
              </span>
              <span>
                <b>◈</b>Ilé
              </span>
              <span>
                <b>♣</b>Rò
              </span>
            </div>
            <Link className="mini" to="/book">
              Book a call <Arrow />
            </Link>
          </article>
          <article className="feed">
            <header>
              Studio Feed <span>· June 5</span>
            </header>
            <div>
              <div className="num">
                <span data-end="120">120</span>+
              </div>
              Projects successfully
              <br />
              launched worldwide
            </div>
          </article>
        </div>
        <div className="growth rise">
          <svg viewBox="0 0 20 20">
            <path
              d="m3 10 5 5 9-10"
              fill="none"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
          Lagos, NG
        </div>
        <p className="available rise">
          Available for
          <br />
          <i className="dot"></i>new projects
        </p>
        <div className="project rise">
          Selected Work
          <header>
            <strong>ORÍ Parfums</strong>[2025]
          </header>
          <Link
            className="shot"
            to="/work/ori"
            aria-label="View ORÍ Parfums project"
          >
            <img
              src="/images/ori.webp"
              alt="Amber ORÍ perfume bottle on a terracotta plinth"
            />
            <i>
              <Arrow />
            </i>
            <span className="track">
              <b></b>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
