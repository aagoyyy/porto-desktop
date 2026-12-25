import { about } from "../data/profile";
import { work } from "../data/work";

export const NARROW = 760; // below this the desktop turns into a phone
export const TOP = 30; // menu bar
export const DOCK = 88;

const BAR = 40;
const FOOT = 52;

// Every window is known by an id: "welcome", "about", "folder:<slug>" or
// "video:<slug>:<number>". This works out its title, colour and first size.
export function describe(id, screen) {
  const [kind, slug, number] = id.split(":");
  const item = work.find((entry) => entry.slug === slug);

  if (kind === "video") {
    const video = item.videos[number];
    const room = screen.height - TOP - DOCK - BAR - FOOT - 50;
    const width = item.wide
      ? Math.min(640, screen.width * 0.5, (room * 16) / 9)
      : Math.min(320, (room * 9) / 16);
    return {
      kind,
      item,
      video,
      number: Number(number),
      title: video.title,
      color: item.color,
      width,
      height: (item.wide ? (width * 9) / 16 : (width * 16) / 9) + BAR + FOOT,
    };
  }
  if (kind === "folder") {
    return { kind, item, title: item.title, color: item.color, width: 780, height: 470 };
  }
  return {
    welcome: { kind, title: "Welcome", color: "sky", width: 640, height: 470 },
    about: { kind, title: `About ${about.name.split(" ")[0]}`, color: "mint", width: 720, height: 540 },
    process: { kind, title: "How I work", color: "lemon", width: 520, height: 440 },
    compare: { kind, title: "Before and after", color: "sky", width: 680, height: 40 + 382 + 62 },
    trash: { kind, title: "Trash", color: "sky", width: 500, height: 400 },
    contact: { kind, title: "Contact", color: "pink", width: 440, height: 500 },
    missing: { kind, title: "File not found", color: "pink", width: 420, height: 240 },
  }[kind];
}

const clamp = (value, min, max) => Math.max(min, Math.min(Math.max(min, max), value));

let serial = 0; // stays with a window for life, whatever it shows

function place(id, screen, spot) {
  const size = describe(id, screen);
  const width = Math.min(size.width, screen.width - 24);
  const height = Math.min(size.height, screen.height - TOP - DOCK - 16);
  serial += 1;
  return {
    key: serial,
    id,
    width,
    height,
    x: clamp(spot.x, 12, screen.width - width - 12),
    y: clamp(spot.y, TOP + 8, screen.height - DOCK - height),
    big: false,
    small: false,
  };
}

// The windows that are open when someone arrives.
export function arrange(path, screen) {
  if (!screen) {
    // Rendered for search engines: open everything that has something to say.
    const page = work.find(({ slug }) => path === `/work/${slug}`);
    const ids = page
      ? [`folder:${page.slug}`]
      : path === "/"
        ? ["welcome", ...work.map(({ slug }) => `folder:${slug}`), "compare", "process", "about", "contact"]
        : ["missing"];
    const virtual = { width: 1440, height: 900 };
    return ids.map((id) => place(id, virtual, { x: 150, y: 40 }));
  }

  const { width, height } = screen;
  const page = work.find(({ slug }) => path === `/work/${slug}`);
  const lost = !page && path !== "/";
  if (width < NARROW) {
    const id = page ? `folder:${page.slug}` : lost ? "missing" : null;
    return id ? [place(id, screen, { x: 0, y: 0 })] : [];
  }

  const open = [];
  const first = work.find(({ wide, videos }) => !wide && videos.length);
  const cinema = work.find(({ wide, videos }) => wide && videos.length);
  if (cinema && width > 1100) {
    open.push(place(`video:${cinema.slug}:0`, screen, { x: width * 0.25, y: height * 0.46 }));
  }
  if (first) {
    open.push(place(`video:${first.slug}:1`, screen, { x: width - 490, y: height * 0.08 }));
  }
  open.push(place("welcome", screen, { x: width * 0.05, y: height * 0.09 }));
  if (page) open.push(place(`folder:${page.slug}`, screen, { x: width * 0.16, y: height * 0.2 }));
  if (lost) open.push(place("missing", screen, { x: width / 2 - 210, y: height * 0.3 }));
  return open;
}

// The last window in the list is the one in front.
export function reducer(windows, action) {
  const { id } = action;
  const change = (values) =>
    windows.map((entry) => (entry.id === id ? { ...entry, ...values } : entry));
  const raise = (list) => {
    const target = list.find((entry) => entry.id === id);
    return [...list.filter((entry) => entry !== target), target];
  };

  switch (action.type) {
    case "open": {
      if (windows.some((entry) => entry.id === id)) return raise(change({ small: false }));
      const step = (windows.length % 6) * 34;
      const { width, height } = action.screen;
      return [
        ...windows,
        place(id, action.screen, { x: width * 0.15 + step, y: height * 0.09 + step }),
      ];
    }
    case "reset":
      return arrange("/", action.screen);
    case "front":
      return windows.at(-1)?.id === id ? windows : raise(windows);
    case "close":
      return windows.filter((entry) => entry.id !== id);
    case "small":
      return change({ small: true });
    case "big":
      return raise(change({ big: !windows.find((entry) => entry.id === id).big }));
    case "set":
      return change(action.values);
    // Show another video in the same window.
    case "swap": {
      if (windows.some((entry) => entry.id === action.next)) {
        return reducer(windows.filter((entry) => entry.id !== id), {
          type: "front",
          id: action.next,
        });
      }
      return change({ id: action.next });
    }
    case "fit": {
      const { width, height } = action.screen;
      return windows.map((entry) => ({
        ...entry,
        x: clamp(entry.x, 12, width - Math.min(entry.width, width - 24) - 12),
        y: clamp(entry.y, TOP + 8, height - DOCK - 60),
      }));
    }
    default:
      return windows;
  }
}
