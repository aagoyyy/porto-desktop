import { useEffect, useReducer, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import AboutView from "./apps/AboutView";
import CompareView from "./apps/CompareView";
import ContactView from "./apps/ContactView";
import FolderView from "./apps/FolderView";
import ProcessView from "./apps/ProcessView";
import TrashView from "./apps/TrashView";
import VideoView from "./apps/VideoView";
import Welcome from "./apps/Welcome";
import AppIcon from "./components/AppIcon";
import Boot from "./components/Boot";
import ContextMenu from "./components/ContextMenu";
import Dock from "./components/Dock";
import Folder from "./components/Folder";
import MenuBar from "./components/MenuBar";
import Spotlight from "./components/Spotlight";
import Window from "./components/Window";
import { contact, wallpapers } from "./data/profile";
import { work } from "./data/work";
import { getMeta } from "./lib/meta";
import { useTheme } from "./lib/theme";
import { NARROW, arrange, describe, reducer } from "./lib/windows";

const measure = () => ({
  width: document.documentElement.clientWidth,
  height: window.innerHeight,
});
const onServer = typeof window === "undefined";

function App({ path }) {
  const [screen, setScreen] = useState(() =>
    onServer ? { width: 1440, height: 900 } : measure()
  );
  const [windows, send] = useReducer(reducer, null, () =>
    arrange(path, onServer ? null : screen)
  );
  const [wallpaper, setWallpaper] = useState(0);
  const [searching, setSearching] = useState(false);
  const [menu, setMenu] = useState(null);
  const [dark, switchTheme] = useTheme();
  const changeWallpaper = () => setWallpaper((wallpaper + 1) % wallpapers.length);
  const narrow = screen.width < NARROW;
  const visible = windows.filter((entry) => !entry.small);
  const front = visible.at(-1)?.id;

  useEffect(() => {
    document.title = getMeta(path).title;
  }, [path]);

  useEffect(() => {
    const onResize = () => {
      const next = measure();
      setScreen(next);
      send({ type: "fit", screen: next });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearching((old) => !old);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // On a phone the back button closes the app in front.
  const latest = useRef(front);
  useEffect(() => {
    latest.current = front;
  }, [front]);
  useEffect(() => {
    const onBack = () => {
      if (measure().width < NARROW && latest.current) {
        send({ type: "close", id: latest.current });
      }
    };
    window.addEventListener("popstate", onBack);
    return () => window.removeEventListener("popstate", onBack);
  }, []);

  const open = (id) => {
    if (narrow && !windows.some((entry) => entry.id === id)) {
      window.history.pushState({ app: id }, "");
    }
    send({ type: "open", id, screen });
  };
  const close = (id) => {
    // Going back closes it, and leaves no empty step in the history.
    if (narrow && window.history.state?.app) window.history.back();
    else send({ type: "close", id });
  };

  // The dock brings an app back, raises it, or puts it away when it is already
  // in front. A folder takes the videos opened from it along.
  const press = (id) => {
    const slug = id.startsWith("folder:") && id.slice(7);
    const own = windows.filter(
      (entry) => entry.id === id || (slug && entry.id.startsWith(`video:${slug}:`))
    );
    const hidden = own.filter((entry) => entry.small);
    if (!own.length) open(id);
    else if (hidden.length) hidden.forEach((entry) => open(entry.id));
    else if (own.some((entry) => entry.id === front)) {
      own.forEach((entry) => send({ type: "small", id: entry.id }));
    } else own.forEach((entry) => open(entry.id));
  };

  const icons = [
    ...work.map((item) => ({ id: `folder:${item.slug}`, label: item.title, item })),
    { id: "compare", label: "Before and after" },
    { id: "process", label: "How I work" },
    { id: "about", label: "About me" },
    { id: "contact", label: "Contact" },
  ];

  const content = (entry) => {
    const { kind, item, video, number } = describe(entry.id, screen);
    if (kind === "video") {
      return (
        <VideoView
          key={video.url}
          item={item}
          video={video}
          number={number}
          playing={!entry.small && (!narrow || entry.id === front)}
          swap={(next) => send({ type: "swap", id: entry.id, next })}
        />
      );
    }
    if (kind === "folder") {
      return (
        <FolderView
          item={item}
          open={open}
          swap={(next) => send({ type: "swap", id: entry.id, next })}
        />
      );
    }
    if (kind === "welcome") return <Welcome open={open} />;
    if (kind === "about") return <AboutView />;
    if (kind === "process") return <ProcessView />;
    if (kind === "contact") return <ContactView />;
    if (kind === "compare") return <CompareView />;
    if (kind === "trash") return <TrashView />;
    return (
      <div className="missing">
        <p>This file was moved, renamed, or left on the cutting room floor.</p>
        <button type="button" className="button" onClick={() => close(entry.id)}>
          Back to the desktop
        </button>
      </div>
    );
  };

  const closeAll = () => windows.forEach(({ id }) => send({ type: "close", id }));

  // Right-clicking the desktop itself, not something on it.
  const onContextMenu = (event) => {
    if (narrow || event.target.closest(".window, .dock, .menu-bar, .icons a, .spotlight, .menu-list")) return;
    event.preventDefault();
    setMenu({ x: event.clientX, y: event.clientY });
  };

  return (
    <main className={narrow ? "phone" : "desktop"} onContextMenu={onContextMenu}>
      <div className="wallpaper" aria-hidden="true">
        {wallpapers.map((src, i) => (
          <img key={src} className={i === wallpaper ? "is-on" : undefined} src={src} alt="" />
        ))}
      </div>

      {narrow ? (
        <Welcome open={open} narrow />
      ) : (
        <MenuBar
          appName={front && describe(front, screen).title}
          open={open}
          search={() => setSearching(true)}
          changeWallpaper={changeWallpaper}
          closeAll={closeAll}
          dark={dark}
          switchTheme={switchTheme}
        />
      )}

      <ul className="icons">
        {icons.map(({ id, label, item }) => (
          <li key={id}>
            <a
              href={item ? `/work/${item.slug}` : "/"}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                open(id);
              }}
              draggable="false"
            >
              {item ? <Folder item={item} /> : <AppIcon kind={id} />}
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="windows">
        <AnimatePresence>
          {/* Drawn in a fixed order, so raising a window never restarts a video */}
          {[...windows].sort((a, b) => a.key - b.key).map((entry) => (
            <Window
              key={entry.key}
              entry={entry}
              screen={screen}
              narrow={narrow}
              front={entry.id === front}
              order={windows.indexOf(entry) + 1}
              send={send}
              close={close}
            >
              {content(entry)}
            </Window>
          ))}
        </AnimatePresence>
      </div>

      {narrow ? (
        <footer className="phone-dock">
          <a className="button" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp me
          </a>
          <button type="button" className="button is-plain" onClick={() => setSearching(true)}>
            Search
          </button>
        </footer>
      ) : (
        <Dock
          windows={windows}
          press={press}
          search={() => setSearching(true)}
          changeWallpaper={changeWallpaper}
        />
      )}

      {menu && (
        <ContextMenu
          at={menu}
          screen={screen}
          close={() => setMenu(null)}
          items={[
            ["Change wallpaper", changeWallpaper],
            [dark ? "Use light mode" : "Use dark mode", switchTheme],
            ["Search", () => setSearching(true)],
            ["Put windows back", () => send({ type: "reset", screen })],
            ["Close all windows", closeAll],
          ]}
        />
      )}
      <Boot />

      {searching && <Spotlight open={open} close={() => setSearching(false)} />}
    </main>
  );
}

export default App;
