import { useState, type ChangeEvent, type TextareaHTMLAttributes } from "react";
import { AppButton } from "../AppButton/AppButton";
import s from "./AppTextarea.module.scss";

interface AppTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  classNames?: string;
}

export const AppTextarea = ({
  classNames,
  ...otherProps
}: AppTextareaProps) => {
  const [text, setText] = useState("");

  return (
    <div
      className={[s.appTextareaWrapper, classNames].filter(Boolean).join(" ")}
    >
      <textarea
        {...otherProps}
        className={[s.appTextarea, classNames].filter(Boolean).join(" ")}
        value={text}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          setText(e.currentTarget.value)
        }
      />
      {text && (
        <AppButton
          classNames={s.cross}
          colorType="primary"
          onClick={() => {
            setText("");
          }}
        >
          X
        </AppButton>
      )}
    </div>
  );
};
