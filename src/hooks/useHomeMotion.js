import { useLayoutEffect } from "react";
const clamp = (value) => Math.min(1, Math.max(0, value));
export default function useHomeMotion(root) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const container = root.current;
    const find = (selector) => container.querySelector(selector);
    const all = (selector) => Array.from(container.querySelectorAll(selector));
    const cleanup = [];
    function animate(el, frames, options) {
      const effect = el.animate(frames, options);
      cleanup.push(() => effect.cancel());
    }
    function reveal(el, from, duration, delay = 0) {
      animate(
        el,
        [from, { opacity: 1, translate: "0 0", filter: "blur(0px)", scale: 1 }],
        {
          duration,
          delay,
          easing: "cubic-bezier(.19,.75,.22,1)",
          fill: "backwards",
        },
      );
    }
    function tween(ms, update, delay = 0) {
      const start = performance.now() + delay;
      let frame;
      function tick(now) {
        const progress = clamp((now - start) / ms);
        update(progress);
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      tick(start);
      cleanup.push(() => cancelAnimationFrame(frame));
    }
    function count(parent, duration, delay = 0) {
      const elements = all(`${parent} [data-end]`);
      tween(
        duration,
        (p) =>
          elements.forEach((el) => {
            el.textContent = Math.round(
              Number(el.dataset.end) * (1 - (1 - p) ** 3),
            );
          }),
        delay,
      );
    }
    const photo = find(".photo");
    all("h1 b").forEach((line, i) =>
      reveal(line, { translate: "0 110%" }, 1000, i * 110),
    );
    reveal(
      photo,
      { opacity: 0, translate: "0 40px", filter: "blur(14px)" },
      1300,
    );
    reveal(find("nav"), { opacity: 0, translate: "0 -25px" }, 850);
    all(".rise").forEach((el, i) =>
      reveal(el, { opacity: 0, translate: "0 14px" }, 800, 130 + i * 55),
    );
    animate(
      find(".track b"),
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 1300, delay: 600, fill: "backwards", easing: "ease-out" },
    );
    count(".stats", 1400);
    const words = all(".line span");
    const statement = find(".statement");
    function fill(progress) {
      words.forEach((word, i) => {
        const c = Math.round(
          111 + 133 * clamp((progress * (words.length + 2) - i) / 3),
        );
        word.style.color = `rgb(${c + 3},${c - 7},${c - 21})`;
      });
    }
    function trust(delay = 0) {
      count(".panel", 1700, delay);
      all(".avatars img").forEach((el, i) =>
        reveal(el, { opacity: 0, scale: 0.4 }, 580, delay + i * 145),
      );
    }
    if (new URLSearchParams(location.search).get("rec") === "1") {
      tween(2900, fill, 1300);
      trust(3500);
      animate(
        find(".awards"),
        [{ transform: "none" }, { transform: "translateY(-6rem)" }],
        { duration: 320, delay: 5300, fill: "forwards" },
      );
      animate(
        photo,
        [{ transform: "translateY(0)" }, { transform: "translateY(30rem)" }],
        { duration: 9000, fill: "forwards" },
      );
    } else {
      function update() {
        const rect = statement.getBoundingClientRect();
        fill(
          (innerHeight * 0.88 - rect.top) /
            (innerHeight * 0.55 + rect.height * 0.35),
        );
        const max = photo.offsetHeight * (innerWidth <= 760 ? 0.065 : 0.15);
        photo.style.transform = `translateY(${Math.min(scrollY * 0.12, max)}px)`;
      }
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          trust();
          observer.disconnect();
        }
      });
      observer.observe(find(".panel"));
      cleanup.push(() => {
        observer.disconnect();
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      });
    }
    return () => cleanup.forEach((dispose) => dispose());
  }, [root]);
}
