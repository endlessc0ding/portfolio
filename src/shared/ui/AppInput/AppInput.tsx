import { useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import s from "./AppInput.module.scss";
import { AppButton } from "../AppButton/AppButton";

interface AppInputProps extends InputHTMLAttributes<HTMLInputElement> {
  classNames?: string;
}

export const AppInput = ({ classNames, ...otherProps }: AppInputProps) => {
  const [text, setText] = useState("");
  return (
    <div className={[s.appInputWrapper].filter(Boolean).join(" ")}>
      <input
        {...otherProps}
        className={[s.appInput, classNames].filter(Boolean).join(" ")}
        value={text}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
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
