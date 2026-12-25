import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { DOCK, TOP, describe } from "../lib/windows";

function Window({ entry, screen, narrow, front, order, send, close, children }) {
  const node = useRef(null);
  const [held, setHeld] = useState(false);
  const { id, x, y, width, height, big, small } = entry;
  const { title, kind } = describe(id, screen);
  const full = narrow || big;

  // Take the keyboard along when a window opens.
  useEffect(() => {
    node.current.focus({ preventScroll: true });
  }, []);

  // Follows the pointer until it is let go. `change` turns the distance
  // travelled into new values for this window.
  const follow = (event, change) => {
    const from = { x: event.clientX, y: event.clientY };
    const handle = event.currentTarget;
    handle.setPointerCapture(event.pointerId);
    const move = (next) => {
      setHeld(true);
      send({ type: "set", id, values: change(next.clientX - from.x, next.clientY - from.y) });
    };
    const stop = () => {
      setHeld(false);
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", stop);
      handle.removeEventListener("pointercancel", stop);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  };

  // Part of the bar always stays within reach.
  const drag = (event) =>
    follow(event, (right, down) => ({
      x: Math.max(120 - width, Math.min(screen.width - 120, x + right)),
      y: Math.max(TOP, Math.min(screen.height - DOCK - 40, y + down)),
    }));
  const resize = (event) =>
    follow(event, (right, down) => ({
      width: Math.max(280, width + right),
      height: Math.max(200, height + down),
    }));

  const place = full
    ? {
        x: 0,
        y: narrow ? 0 : TOP,
        width: screen.width,
        height: screen.height - (narrow ? 0 : TOP + DOCK),
      }
    : { x, y, width, height };

  return (
    <motion.section
      ref={node}
      className={`window is-${kind}${front ? " is-front" : ""}${full ? " is-full" : ""}`}
      style={{ zIndex: order }}
      role="dialog"
      aria-label={title}
      aria-hidden={small || undefined}
      tabIndex={-1}
      initial={
        narrow
          ? { ...place, y: "100%", opacity: 1, scale: 1 }
          : { ...place, y: y + 40, opacity: 0, scale: 0.9 }
      }
      animate={
        small
          ? {
              ...place,
              x: (screen.width - place.width) / 2,
              y: screen.height - place.height / 2,
              scale: 0.08,
              opacity: 0,
              transitionEnd: { visibility: "hidden" },
            }
          : { ...place, scale: 1, opacity: 1, visibility: "visible" }
      }
      exit={narrow ? { y: "100%" } : { opacity: 0, scale: 0.92 }}
      transition={held ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 32 }}
      onPointerDownCapture={() => send({ type: "front", id })}
      onFocusCapture={() => send({ type: "front", id })}
      onKeyDown={(event) => event.key === "Escape" && close(id)}
    >
      <header
        className="window-bar"
        onPointerDown={(event) => {
          if (!full && !event.target.closest("button")) drag(event);
        }}
        onDoubleClick={(event) => {
          if (!narrow && !event.target.closest("button")) send({ type: "big", id });
        }}
      >
        <div className="lights">
          <button type="button" aria-label={`Close ${title}`} onClick={() => close(id)}>
            {narrow ? "Done" : <X strokeWidth={3.5} />}
          </button>
          {!narrow && (
            <>
              <button type="button" aria-label={`Minimise ${title}`} onClick={() => send({ type: "small", id })}>
                <Minus strokeWidth={3.5} />
              </button>
              <button type="button" aria-label={`${big ? "Shrink" : "Enlarge"} ${title}`} onClick={() => send({ type: "big", id })}>
                <Plus strokeWidth={3.5} />
              </button>
            </>
          )}
        </div>
        <h2>{title}</h2>
      </header>
      <div className="window-body">{children}</div>
      {!full && <div className="window-resize" onPointerDown={resize} aria-hidden="true" />}
    </motion.section>
  );
}

export default Window;
