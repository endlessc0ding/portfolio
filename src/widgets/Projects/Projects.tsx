import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import s from "./Projects.module.scss";
import { AppButton } from "@/shared/ui/AppButton/AppButton";
import PortfolioImage from "@/shared/assets/projects/portfolioImage.png";
import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { AppText } from "@/shared/ui/AppText/AppText";
import { useState } from "react";
import { useTranslation } from "react-i18next";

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

const worksList: WorkItemType[] = [
  {
    id: "1",
    imageUrl: PortfolioImage,
    title: "Portfolio",
    techStack: ["HTML", "Sass", "Vite", "React"],
    livePreview: "https://github.com/endlessc0ding",
    viewCode: "https://github.com/endlessc0ding",
  },
  {
    id: "2",
    imageUrl: PortfolioImage,
    title: "React",
    techStack: ["HTML", "Sass", "Vite", "React"],
    livePreview: "https://github.com/endlessc0ding",
    viewCode: "https://github.com/endlessc0ding",
  },
  {
    id: "3",
    imageUrl: PortfolioImage,
    title: "Vue3",
    techStack: ["HTML", "Sass", "Vite", "Vue"],
    livePreview: "https://github.com/endlessc0ding",
    viewCode: "https://github.com/endlessc0ding",
  },
  {
    id: "4",
    imageUrl: PortfolioImage,
    title: "Vue",
    techStack: ["HTML", "Sass", "Vite", "Vue"],
    livePreview: "https://github.com/endlessc0ding",
    viewCode: "https://github.com/endlessc0ding",
  },
  {
    id: "5",
    imageUrl: PortfolioImage,
    title: "React Native",
    techStack: ["HTML", "Sass", "Vite", "React Native"],
    livePreview: "https://github.com/endlessc0ding",
    viewCode: "https://github.com/endlessc0ding",
  },
  {
    id: "6",
    imageUrl: PortfolioImage,
    title: "Node JS",
    techStack: ["HTML", "Sass", "Vite", "Node JS"],
    livePreview: "https://github.com/endlessc0ding",
    viewCode: "https://github.com/endlessc0ding",
  },
];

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
            const { id, title, imageUrl, techStack, livePreview, viewCode } =
              workItem;
            return (
              <article key={id} className={s.workItem}>
                <div className={s.imageWrapper}>
                  <img className={s.worksItemImg} alt={title} src={imageUrl} />
                </div>
                <div className={s.content}>
                  <AppTitle title={title} TagName="h3" />
                  <p>
                    <AppText
                      text={"Tech Stack:"}
                      TagName="span"
                      colorType="secondary"
                    />
                    <span> {techStack.join(", ")}</span>
                  </p>
                  <div className={s.links}>
                    <AppLink
                      variant="underline"
                      to={livePreview}
                      target="_blank"
                    >
                      Live Preview
                    </AppLink>
                    <AppLink variant="underline" to={viewCode} target="_blank">
                      Code
                    </AppLink>
                  </div>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
};
