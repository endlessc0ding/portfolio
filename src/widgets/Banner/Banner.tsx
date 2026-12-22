import { useTranslation } from "react-i18next";
import s from "./Banner.module.scss";
import Avatar from "@/shared/assets/ava.jpg";
import { AppText } from "@/shared/ui/AppText/AppText";
import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";

interface BannerProps {
  classNames?: string;
}

export const Banner = ({ classNames }: BannerProps) => {
  const { t } = useTranslation();
  return (
    <section className={[s.banner, classNames].filter(Boolean).join(" ")}>
      <div className={s.content}>
        <AppText text={t("Hi, I'm VI")} fontSize="h0" colorType="secondary" />
        <AppTitle
          classNames={s.title}
          title={t("Front-End Developer")}
          TagName="h1"
        />
        <AppText
          text={t("I build things for you")}
          fontSize="h3"
          colorType="secondary"
        />
      </div>
      <div className={s.wrapper}>
        <img className={s.ava} src={Avatar} alt="Avatar" />
      </div>
    </section>
  );
};
