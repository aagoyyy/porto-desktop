import { useEffect, useRef, useState } from "react";
import { Moon, Search, Sun } from "lucide-react";
import { contact } from "../data/profile";
import { work } from "../data/work";

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time>
      {now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}{" "}
      {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}

function MenuBar({ appName, open, search, changeWallpaper, closeAll, dark, switchTheme }) {
  const [shown, setShown] = useState(null);
  const bar = useRef(null);

  const menus = [
    {
      name: "Agoyy",
      items: [
        ["About Yoga", () => open("about")],
        ["How I work", () => open("process")],
        ["Before and after", () => open("compare")],
        ["Change wallpaper", changeWallpaper],
        ["Close all windows", closeAll],
      ],
    },
    {
      name: "Work",
      items: work.map((item) => [item.title, () => open(`folder:${item.slug}`)]),
    },
    {
      name: "Contact",
      items: [
        ["WhatsApp", `https://wa.me/${contact.whatsapp}`],
        ["Email", `mailto:${contact.email}`],
        ["Instagram", `https://www.instagram.com/${contact.instagram}/`],
        ["LinkedIn", contact.linkedin],
        ...(contact.cv ? [["CV", contact.cv]] : []),
      ],
    },
  ];

  useEffect(() => {
    if (shown === null) return;
    const away = (event) => {
      if (event.key === "Escape" || (event.type === "pointerdown" && !bar.current.contains(event.target))) {
        setShown(null);
      }
    };
    window.addEventListener("pointerdown", away);
    window.addEventListener("keydown", away);
    return () => {
      window.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", away);
    };
  }, [shown]);

  return (
    <header className="menu-bar" ref={bar}>
      {menus.map(({ name, items }, i) => (
        <div key={name} className="menu">
          <button
            type="button"
            aria-expanded={shown === i}
            onClick={() => setShown(shown === i ? null : i)}
            onPointerEnter={() => shown !== null && setShown(i)}
          >
            {name}
          </button>
          {shown === i && (
            <ul className="menu-list">
              {items.map(([label, action]) => (
                <li key={label}>
                  {typeof action === "string" ? (
                    <a
                      href={action}
                      onClick={() => setShown(null)}
                      {...(action.startsWith("mailto:")
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setShown(null);
                        action();
                      }}
                    >
                      {label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <span className="menu-app">{appName}</span>
      <button type="button" aria-label="Search" onClick={search}>
        <Search size={15} strokeWidth={2.4} />
      </button>
      <button type="button" aria-label={dark ? "Light mode" : "Dark mode"} onClick={switchTheme}>
        {dark ? <Sun size={15} strokeWidth={2.4} /> : <Moon size={15} strokeWidth={2.4} />}
      </button>
      <Clock />
    </header>
  );
}

export default MenuBar;
