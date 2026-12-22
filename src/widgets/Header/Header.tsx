import type { ReactNode } from "react";
import { AppLink } from "@/shared/ui/AppLink/AppLink";
import { AppContainer } from "@/shared/ui/AppContainer/AppContainer";
import { useTranslation } from "react-i18next";
import { AppButton } from "@/shared/ui/AppButton/AppButton";
import { HeaderNav } from "./HeaderNav";
import s from "./Header.module.scss";

type HeaderProps = {
  btn: ReactNode;
  classNames?: string;
};

export const Header = ({ btn, classNames }: HeaderProps) => {
  const { i18n, t } = useTranslation();
  return (
    <div className={[s.header, classNames].filter(Boolean).join(" ")}>
      <AppContainer classNames={s.container}>
        <AppLink to={"/"}>{"E-Code"}</AppLink>

        <div className={s.switchers}>
          {btn}
          <AppButton
            onClick={() =>
              i18n.changeLanguage(i18n.language === "en" ? "ru" : "en")
            }
          >
            {t("Language")}
          </AppButton>
        </div>

        <HeaderNav />
      </AppContainer>
    </div>
  );
};
