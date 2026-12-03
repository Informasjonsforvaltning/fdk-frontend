import React from "react";
import { Textfield } from "@digdir/designsystemet-react";
import { CopyButton } from "@fellesdatakatalog/ui";
import { type LocaleCodes } from "@fdk-frontend/localization";
import styles from "./styles.module.scss";

type InputWithCopyButtonProps = {
  value: string;
  inputLabel: string;
  locale: LocaleCodes;
};

const InputWithCopyButton = ({
  value,
  inputLabel,
  locale,
  ...props
}: InputWithCopyButtonProps & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={styles.wrapper}
      {...props}
    >
      <Textfield
        className={styles.input}
        value={value}
        aria-label={inputLabel}
        readOnly
      />
      <CopyButton
        className={styles.button}
        locale={locale}
        copyOnClick={value}
        icon
      />
    </div>
  );
};

export default InputWithCopyButton;
