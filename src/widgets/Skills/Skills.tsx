import type { ComponentType, SVGProps } from "react";
import s from "./Skills.module.scss";
import Html from "@/shared/assets/skills/html.svg?react";
import Css from "@/shared/assets/skills/css.svg?react";
import Js from "@/shared/assets/skills/js.svg?react";
import React from "@/shared/assets/skills/react.svg?react";
import Redux from "@/shared/assets/skills/redux.svg?react";
import Bootstrap from "@/shared/assets/skills/bootstrap.svg?react";
import Sass from "@/shared/assets/skills/sass.svg?react";
import Tailwind from "@/shared/assets/skills/tailwind.svg?react";
import Git from "@/shared/assets/skills/git.svg?react";
import Greensock from "@/shared/assets/skills/greensock.svg?react";
import Vscode from "@/shared/assets/skills/vscode.svg?react";
import Github from "@/shared/assets/skills/github.svg?react";
// import Docker from '@/shared/assets/skills/docker.svg?react';
// import Express from '@/shared/assets/skills/express.svg?react';
// import Jest from '@/shared/assets/skills/jest.svg?react';
// import MongoDB from '@/shared/assets/skills/mongoDB.svg?react';
// import Nest from '@/shared/assets/skills/nest.svg?react';
// import PostgreSQL from '@/shared/assets/skills/postgreSQL.svg?react';
// import ReactNative from '@/shared/assets/skills/reactNative.svg?react';
// import StyledComponents from '@/shared/assets/skills/styledComponents.svg?react';
// import Ts from '@/shared/assets/skills/ts.svg?react';
import { AppIcon } from "@/shared/ui/AppIcon/AppIcon";
import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import { useTranslation } from "react-i18next";

interface SkillsProps {
  classNames?: string;
}

const skillsItems: ComponentType<SVGProps<SVGSVGElement>>[] = [
  Html,
  Css,
  Js,
  React,
  Redux,
  Bootstrap,
  Sass,
  Tailwind,
  Git,
  Greensock,
  Vscode,
  Github,
  // Express,
  // Jest,
  // MongoDB,
  // Nest,
  // PostgreSQL,
  // ReactNative,
  // StyledComponents,
  // Ts,
];

export const Skills = ({ classNames }: SkillsProps) => {
  const { t } = useTranslation();
  return (
    <section className={[s.skills, classNames].filter(Boolean).join(" ")}>
      <AppTitle title={t("My Tech Stack")} />
      <div className={s.list}>
        {skillsItems.map((Skill, i) => (
          <span className={s.item} key={i}>
            <AppIcon Svg={Skill} />
          </span>
        ))}
      </div>
    </section>
  );
};
