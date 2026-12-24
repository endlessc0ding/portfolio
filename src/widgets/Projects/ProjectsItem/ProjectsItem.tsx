import { AppLink } from "@/shared/ui/AppLink/AppLink";

import s from "./ProjectsItem.module.scss";
import { AppText } from "@/shared/ui/AppText/AppText";
import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import type { WorkItemType } from "../Projects";
import { useTranslation } from "react-i18next";

interface ProjectsItemProps {
  workItem: WorkItemType;
  classNames?: string;
}

export const ProjectsItem = ({ workItem, classNames }: ProjectsItemProps) => {
  const { id, title, imageUrl, techStack, livePreview, viewCode } = workItem;
  const { t } = useTranslation();

  return (
    <article
      className={[s.projectItem, classNames].filter(Boolean).join(" ")}
      key={id}
    >
      <div className={s.imageWrapper}>
        <img className={s.projectItemImg} alt={title} src={imageUrl} />
      </div>
      <div className={s.content}>
        <AppTitle title={title} TagName="h3" />
        <p>
          <AppText text={"Tech Stack:"} TagName="span" colorType="secondary" />
          <span> {techStack.join(", ")}</span>
        </p>
        <div className={s.links}>
          <AppLink variant="underline" to={livePreview} target="_blank">
            {t("Demo")}
          </AppLink>
          <AppLink variant="underline" to={viewCode} target="_blank">
            {t("Code")}
          </AppLink>
        </div>
      </div>
    </article>
  );
};
