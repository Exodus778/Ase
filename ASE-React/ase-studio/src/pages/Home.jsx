import { useRef } from "react";
import Hero from "../components/home/Hero";
import Manifesto from "../components/home/Manifesto";
import Trust from "../components/home/Trust";
import { Menu } from "../components/Navigation";
import useHomeMotion from "../hooks/useHomeMotion";
export default function Home() {
  const root = useRef(null),
    menu = useRef(null);
  useHomeMotion(root);
  return (
    <>
      <main ref={root}>
        <Hero openMenu={() => menu.current.showModal()} />
        <Manifesto />
        <Trust />
      </main>
      <Menu menuRef={menu} />
    </>
  );
}
