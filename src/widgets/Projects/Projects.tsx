import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import s from "./Projects.module.scss";
import { AppButton } from "@/shared/ui/AppButton/AppButton";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { worksList } from "./projectsData";
import { ProjectsItem } from "./ProjectsItem/ProjectsItem";

interface ProjectsProps {
  classNames?: string;
}

export const tabsList = [
  "All",
  "React",
  "Vue",
  "React Native",
  "Node JS",
] as const;
// 'Next', "Nuxt","Electrone",

export type TabListType = (typeof tabsList)[number];

export interface WorkItemType {
  id: string;
  imageUrl: string;
  title: string;
  techStack: (Exclude<TabListType, "All"> | "HTML" | "Sass" | "Vite")[];
  livePreview: string;
  viewCode: string;
}

export const Projects = ({ classNames }: ProjectsProps) => {
  const [tab, setTab] = useState<TabListType>("All");
  const { t } = useTranslation();
  return (
    <section className={[s.projects, classNames].filter(Boolean).join(" ")}>
      <AppTitle title={t("Projects")} />
      <div className={s.tabs} role="tablist">
        {tabsList.map((tabItem) => (
          <AppButton
            fontSize="l"
            key={tabItem}
            active={tab === tabItem}
            onClick={() => setTab(tabItem)}
            role="tab"
            aria-selected={tab === tabItem}
          >
            {tabItem}
          </AppButton>
        ))}
      </div>

      <div className={s.works}>
        {worksList
          .filter(
            (workItem) => tab === "All" || workItem.techStack.includes(tab)
          )
          .map((workItem) => {
            return <ProjectsItem key={workItem.id} workItem={workItem} />;
          })}
      </div>
    </section>
  );
};
