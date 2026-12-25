import { AtSign, ListChecks, Smile, UserRound } from "lucide-react";

const icons = {
  welcome: [Smile, "sky"],
  about: [UserRound, "mint"],
  process: [ListChecks, "lemon"],
  contact: [AtSign, "pink"],
};

function AppIcon({ kind }) {
  const [Icon, color] = icons[kind];
  return (
    <span className={`app-icon is-${color}`} aria-hidden="true">
      <Icon strokeWidth={2} />
    </span>
  );
}

export default AppIcon;
