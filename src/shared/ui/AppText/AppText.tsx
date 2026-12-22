import s from "./AppText.module.scss";
type AppTextTagName = "p" | "span";
type AppTextFontSize = "h0" | "h3" | "l" | "m" | "s";
type AppTextColorType = "primary" | "secondary";

interface AppTextProps {
  text: string;
  TagName?: AppTextTagName;
  fontSize?: AppTextFontSize;
  colorType?: AppTextColorType;
  classNames?: string;
}

export const AppText = ({
  text,
  TagName = "p",
  fontSize = "s",
  colorType = "primary",
  classNames,
}: AppTextProps) => {
  return (
    <TagName
      className={[s.appText, s[fontSize], s[colorType], classNames]
        .filter(Boolean)
        .join(" ")}
    >
      {text}
    </TagName>
  );
};
