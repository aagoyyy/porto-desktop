import { useEffect, useRef } from "react";

const WIDTH = 210;

function ContextMenu({ at, screen, items, close }) {
  const list = useRef(null);

  useEffect(() => {
    list.current.querySelector("button").focus();
    const away = (event) => {
      if (event.key === "Escape" || (event.type === "pointerdown" && !list.current.contains(event.target))) {
        close();
      }
    };
    window.addEventListener("pointerdown", away);
    window.addEventListener("keydown", away);
    return () => {
      window.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", away);
    };
  }, [close]);

  return (
    <ul
      className="menu-list context-menu"
      ref={list}
      style={{
        left: Math.min(at.x, screen.width - WIDTH - 8),
        top: Math.min(at.y, screen.height - items.length * 34 - 16),
        width: WIDTH,
      }}
      onKeyDown={(event) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const buttons = [...list.current.querySelectorAll("button")];
        const next = buttons.indexOf(document.activeElement) + step;
        buttons[(next + buttons.length) % buttons.length].focus();
      }}
    >
      {items.map(([label, action]) => (
        <li key={label}>
          <button
            type="button"
            onPointerEnter={(event) => event.currentTarget.focus()}
            onClick={() => {
              close();
              action();
            }}
          >
            {label}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContextMenu;
