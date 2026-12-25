import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import AppIcon from "./AppIcon";
import Folder from "./Folder";
import { work } from "../data/work";
import { readVideo } from "../lib/video";

const entries = [
  ...work.map((item) => ({
    id: `folder:${item.slug}`,
    label: item.title,
    type: "Folder",
    icon: <Folder item={item} />,
  })),
  ...work.flatMap((item) =>
    item.videos.map((video, i) => ({
      id: `video:${item.slug}:${i}`,
      label: video.title,
      type: item.title,
      icon: <img src={video.image || readVideo(video.url).image} alt="" />,
    }))
  ),
  { id: "about", label: "About Yoga", type: "Experience and tools", icon: <AppIcon kind="about" /> },
  { id: "compare", label: "Before and after", type: "Drag to compare", icon: <AppIcon kind="compare" /> },
  { id: "process", label: "How I work", type: "Three steps", icon: <AppIcon kind="process" /> },
  { id: "contact", label: "Contact", type: "WhatsApp, email and more", icon: <AppIcon kind="contact" /> },
];

function Spotlight({ open, close }) {
  const [text, setText] = useState("");
  const [picked, setPicked] = useState(0);
  const query = text.trim().toLowerCase();
  const found = entries
    .filter(({ label, type }) => `${label} ${type}`.toLowerCase().includes(query))
    .slice(0, 6);

  const go = (entry) => {
    if (!entry) return;
    close();
    open(entry.id);
  };

  return (
    <div className="spotlight" onPointerDown={(event) => event.target === event.currentTarget && close()}>
      <motion.div
        role="dialog"
        aria-label="Search"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.16 }}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
          if (event.key === "Enter") go(found[picked]);
          const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
          if (!step || !found.length) return;
          event.preventDefault();
          setPicked((picked + step + found.length) % found.length);
        }}
      >
        <label>
          <Search size={24} aria-hidden="true" />
          <input
            autoFocus
            type="text"
            placeholder="Search videos and pages"
            aria-label="Search videos and pages"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setPicked(0);
            }}
          />
        </label>
        <ul>
          {found.map((entry, i) => (
            <li key={entry.id}>
              <button
                type="button"
                tabIndex={-1}
                className={i === picked ? "is-picked" : undefined}
                onPointerEnter={() => setPicked(i)}
                onClick={() => go(entry)}
              >
                <span className="spot-icon">{entry.icon}</span>
                <b>{entry.label}</b>
                <small>{entry.type}</small>
              </button>
            </li>
          ))}
          {!found.length && <li className="spot-none">Nothing found for “{text}”</li>}
        </ul>
      </motion.div>
    </div>
  );
}

export default Spotlight;
