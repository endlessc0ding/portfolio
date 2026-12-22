import s from "./Header.module.scss";

import { AppNavLink } from "@/shared/ui/AppNavLink/AppNavLink";

import { useTranslation } from "react-i18next";

import { routesConfig } from "@/shared/config/routesConfig";
import { useEffect, useState } from "react";

type HeaderNavProps = {
  classNames?: string;
};

export const HeaderNav = ({ classNames }: HeaderNavProps) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <nav className={[s.headerNav, classNames].filter(Boolean).join(" ")}>
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((v) => !v)}
        className={[s.burger, isOpen && s.isOpen].filter(Boolean).join(" ")}
      >
        <span className={s.burgerLine} />
      </button>

      <ul className={[s.navList, isOpen && s.isOpen].filter(Boolean).join(" ")}>
        {routesConfig.map((route) => {
          if (route.path === "*") return null;
          return (
            <li key={route.path}>
              <AppNavLink to={route.path} onClick={() => setIsOpen(false)}>
                {t(route.name)}
              </AppNavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
