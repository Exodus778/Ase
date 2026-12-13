import { useLayoutEffect, useRef } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Header, Footer } from "./components/Navigation";
import Home from "./pages/Home";
import Studio from "./pages/Studio";
import Work from "./pages/Work";
import Project from "./pages/Project";
import Blog from "./pages/Blog";
import Article from "./pages/Article";
import Contact from "./pages/Contact";

function InnerLayout() {
  const main = useRef(null);
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const el = main.current;
    el.focus({ preventScroll: true });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const animation = el.animate(
        [
          { opacity: 0, transform: "translateY(18px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 550, easing: "cubic-bezier(.19,.75,.22,1)" },
      );
      return () => animation.cancel();
    }
  }, [pathname]);
  return (
    <div id="inside">
      <div className="wrap">
        <Header />
        <main id="page" className="endspace" tabIndex={-1} ref={main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
export default function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const title = document.querySelector("#page h1")?.textContent;
    document.title = title
      ? `ÀṢẸ Studio · ${title}`
      : "ÀṢẸ Creative Studio, Lagos";
  }, [pathname]);
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route element={<InnerLayout />}>
          <Route path="/studio" element={<Studio />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Article />} />
          <Route path="/contact" element={<Contact key="contact" />} />
          <Route path="/book" element={<Contact key="booking" booking />} />
        </Route>
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
