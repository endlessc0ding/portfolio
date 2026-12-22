import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import s from "./Services.module.scss";
import CheckIcon from "@/shared/assets/services/check.svg?react";
import { AppText } from "@/shared/ui/AppText/AppText";
import { useTranslation } from "react-i18next";

interface ServicesProps {
  classNames?: string;
}
const solutionsList = [
  {
    id: "1",
    name: "Free consultation",
    price: "0$",
    description: "For most businesses that want to optimize web queries",
    capabilities: [
      { title: "UI Design", icon: <CheckIcon /> },
      { title: "logo design", icon: <CheckIcon /> },
      { title: "seo optimization", icon: <CheckIcon /> },
      { title: "Frontend development", icon: <CheckIcon /> },
      { title: "backend development", icon: <CheckIcon /> },
    ],
  },
  {
    id: "1",
    name: "Free consultation",
    price: "0$",
    description: "For most businesses that want to optimize web queries",
    capabilities: [
      { title: "UI Design", icon: <CheckIcon /> },
      { title: "logo design", icon: <CheckIcon /> },
      { title: "seo optimization", icon: <CheckIcon /> },
      { title: "Frontend development", icon: <CheckIcon /> },
      { title: "backend development", icon: <CheckIcon /> },
    ],
  },
  {
    id: "1",
    name: "Free consultation",
    price: "0$",
    description: "For most businesses that want to optimize web queries",
    capabilities: [
      { title: "UI Design", icon: <CheckIcon /> },
      { title: "logo design", icon: <CheckIcon /> },
      { title: "seo optimization", icon: <CheckIcon /> },
      { title: "Frontend development", icon: <CheckIcon /> },
      { title: "backend development", icon: <CheckIcon /> },
    ],
  },
  {
    id: "1",
    name: "Free consultation",
    price: "0$",
    description: "For most businesses that want to optimize web queries",
    capabilities: [
      { title: "UI Design", icon: <CheckIcon /> },
      { title: "logo design", icon: <CheckIcon /> },
      { title: "seo optimization", icon: <CheckIcon /> },
      { title: "Frontend development", icon: <CheckIcon /> },
      { title: "backend development", icon: <CheckIcon /> },
    ],
  },
];

export const Services = ({ classNames }: ServicesProps) => {
  const { t } = useTranslation();
  return (
    <section className={[s.services, classNames].filter(Boolean).join(" ")}>
      <AppTitle title={t("Services")} />
      <div className={s.servicesList}>
        {solutionsList.map((solution, i) => {
          const { id, name, price, description, capabilities } = solution;
          return (
            <div key={id + i} className={s.servicesItem}>
              <AppTitle title={name} TagName="h3" classNames={s.title} />
              <div></div>
              <AppText
                text={price}
                colorType="secondary"
                classNames={s.price}
              />
              <div className={s.description}>{description}</div>
              <div className={s.list}>
                {capabilities.map((item, i) => {
                  return (
                    <div key={id + i} className={s.listItem}>
                      {item.icon}
                      {item.title}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
