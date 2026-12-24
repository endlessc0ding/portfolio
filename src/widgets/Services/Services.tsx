import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import s from "./Services.module.scss";

import { AppText } from "@/shared/ui/AppText/AppText";
import { useTranslation } from "react-i18next";
import { servicesData } from "./servicesDate";

interface ServicesProps {
  classNames?: string;
}

export const Services = ({ classNames }: ServicesProps) => {
  const { t } = useTranslation();
  return (
    <section className={[s.services, classNames].filter(Boolean).join(" ")}>
      <AppTitle title={t("Services")} />
      <div className={s.servicesList}>
        {servicesData.map((data, i) => {
          const { id, name, price, capabilities } = data;
          return (
            <div key={id + i} className={s.servicesItem}>
              <AppTitle title={t(name)} TagName="h3" classNames={s.title} />
              <div></div>
              <AppText
                text={price}
                colorType="secondary"
                classNames={s.price}
              />

              <div className={s.list}>
                {capabilities.map((item, i) => {
                  return (
                    <div key={id + i} className={s.listItem}>
                      {item.icon}
                      {t(item.title)}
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
