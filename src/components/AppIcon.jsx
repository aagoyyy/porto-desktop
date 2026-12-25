import { Contrast, ListChecks, MessageCircle, Search, Smile, SwatchBook, Trash2, UserRound } from "lucide-react";

const icons = {
  welcome: Smile,
  about: UserRound,
  process: ListChecks,
  contact: MessageCircle,
  compare: Contrast,
  trash: Trash2,
  search: Search,
  wallpaper: SwatchBook,
};

function AppIcon({ kind }) {
  const Icon = icons[kind];
  return (
    <span className={`app-icon for-${kind}`} aria-hidden="true">
      <Icon strokeWidth={2} />
    </span>
  );
}

export default AppIcon;
