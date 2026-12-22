import { AppTitle } from "@/shared/ui/AppTitle/AppTitle";
import s from "./Contacts.module.scss";
import { AppInput } from "@/shared/ui/AppInput/AppInput";
import { AppButton } from "@/shared/ui/AppButton/AppButton";
import { useTranslation } from "react-i18next";
// import { useState } from "react";
import { AppTextarea } from "@/shared/ui/AppTextarea/AppTextarea";

interface ContactsProps {
  classNames?: string;
}
// interface DataType {
//   name: string;
//   email?: string;
//   phone?: string;
//   message?: string;
// }
export const Contacts = ({ classNames }: ContactsProps) => {
  const { t } = useTranslation();
  // const [data, setData] = useState<DataType>();
  return (
    <section className={[s.contacts, classNames].filter(Boolean).join(" ")}>
      <AppTitle title={t("Contacts")} />
      <form
        action=""
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className={s.overlay}>
          <AppTitle
            title={t("Request submitted")}
            classNames={s.title}
            TagName="h3"
          />
        </div>
        <AppInput placeholder={t("Name")} />
        <AppInput placeholder={t("E-mail")} />
        <AppInput placeholder={t("Phone")} />
        <AppTextarea placeholder={t("Message")} />
        <AppButton variant="outlined" classNames={s.btn} type="submit">
          {t("Send")}
        </AppButton>
      </form>
    </section>
  );
};
