import { ListChecks, MessageCircle, Search, Smile, SwatchBook, UserRound } from "lucide-react";

const icons = {
  welcome: Smile,
  about: UserRound,
  process: ListChecks,
  contact: MessageCircle,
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
