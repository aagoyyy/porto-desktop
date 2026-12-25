import { useRef } from "react";
import {
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import AppIcon from "./AppIcon";
import Folder from "./Folder";
import { work } from "../data/work";

const SIZE = 52;
const spring = { stiffness: 380, damping: 28, mass: 0.4 };

// Icons swell as the mouse comes near.
function DockItem({ mouse, label, open, onClick, children }) {
  const node = useRef(null);
  const still = useReducedMotion();
  const hop = useAnimationControls();
  const near = useTransform(mouse, (x) => {
    if (still || x === null) return SIZE;
    const box = node.current.getBoundingClientRect();
    const distance = Math.min(1, Math.abs(x - box.left - box.width / 2) / 150);
    return SIZE + 32 * (Math.cos(distance * Math.PI) + 1) * 0.5;
  });
  const width = useSpring(near, spring);
  const scale = useTransform(width, (value) => value / SIZE);

  return (
    <motion.button
      type="button"
      ref={node}
      className={open ? "is-open" : undefined}
      aria-label={label}
      style={{ width }}
      onClick={() => {
        // A closed app hops while it opens.
        if (!open && !still) hop.start({ y: [0, -22, 0, -9, 0], transition: { duration: 0.65 } });
        onClick();
      }}
    >
      <motion.span className="dock-icon" style={{ scale }} animate={hop}>
        {children}
      </motion.span>
      <span className="dock-name">{label}</span>
    </motion.button>
  );
}

function Dock({ windows, press, search, changeWallpaper }) {
  const mouse = useMotionValue(null);
  const isOpen = (id, slug) =>
    windows.some((entry) => entry.id === id || (slug && entry.id.startsWith(`video:${slug}:`)));
  const app = (id, label) => (
    <DockItem mouse={mouse} label={label} open={isOpen(id)} onClick={() => press(id)}>
      <AppIcon kind={id} />
    </DockItem>
  );

  return (
    <nav
      className="dock"
      aria-label="Dock"
      onPointerMove={(event) => event.pointerType === "mouse" && mouse.set(event.clientX)}
      onPointerLeave={() => mouse.set(null)}
    >
      {app("welcome", "Welcome")}
      {work.map((item) => (
        <DockItem
          key={item.slug}
          mouse={mouse}
          label={item.title}
          open={isOpen(`folder:${item.slug}`, item.slug)}
          onClick={() => press(`folder:${item.slug}`)}
        >
          <Folder item={item} />
        </DockItem>
      ))}
      {app("compare", "Before and after")}
      {app("process", "How I work")}
      {app("about", "About")}
      {app("contact", "Contact")}
      <i />
      <DockItem mouse={mouse} label="Search" onClick={search}>
        <AppIcon kind="search" />
      </DockItem>
      <DockItem mouse={mouse} label="Change wallpaper" onClick={changeWallpaper}>
        <AppIcon kind="wallpaper" />
      </DockItem>
      {app("trash", "Trash")}
    </nav>
  );
}

export default Dock;
