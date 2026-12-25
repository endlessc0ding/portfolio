import type { ReactNode } from "react";
import s from "./AppTitle.module.scss";
type AppTitleTag = "h1" | "h2" | "h3";
interface AppTitleProps {
  title: ReactNode;
  TagName?: AppTitleTag;
  classNames?: string;
}

export const AppTitle = ({
  title,
  TagName = "h2",
  classNames,
}: AppTitleProps) => {
  return (
    <TagName className={[s.appTitle, classNames].filter(Boolean).join(" ")}>
      
      {title}
    </TagName>
  );
};
