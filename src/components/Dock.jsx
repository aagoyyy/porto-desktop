import { useEffect, useState } from "react";
import { Image } from "lucide-react";
import AppIcon from "./AppIcon";
import Folder from "./Folder";
import { contact } from "../data/profile";
import { work } from "../data/work";

const names = { welcome: "Welcome", process: "How I work", about: "About", contact: "Contact" };

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time suppressHydrationWarning>
      {now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}

// Opens things, and brings back what was minimised.
function Dock({ windows, front, press, changeWallpaper }) {
  const entries = [
    ["welcome", names.welcome],
    ...work.map((item) => [`folder:${item.slug}`, item.title, item]),
    ["process", names.process],
    ["about", names.about],
    ["contact", names.contact],
  ];
  // A folder also stands for the videos opened from it.
  const isOpen = (id, item) =>
    windows.some((entry) => entry.id === id || (item && entry.id.startsWith(`video:${item.slug}:`)));

  return (
    <footer className="dock">
      <nav aria-label="Apps">
        {entries.map(([id, label, item]) => (
          <button
            type="button"
            key={id}
            className={`${isOpen(id, item) ? "is-open" : ""}${front === id ? " is-front" : ""}`}
            aria-label={label}
            onClick={() => press(id)}
          >
            {item ? <Folder item={item} /> : <AppIcon kind={id} />}
            <span className="dock-name">{label}</span>
          </button>
        ))}
      </nav>
      <div className="dock-end">
        <button type="button" aria-label="Change wallpaper" title="Change wallpaper" onClick={changeWallpaper}>
          <Image size={22} />
        </button>
        <Clock />
        <a
          className="button"
          href={`https://wa.me/${contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp me
        </a>
      </div>
    </footer>
  );
}

export default Dock;
