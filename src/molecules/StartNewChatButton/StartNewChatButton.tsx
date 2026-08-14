import Image from "next/image";
import { StartNewChatButtonProps } from "./StartNewChatButton.types";
import styles from "./StartNewChatButton.module.css";

export default function StartNewChatButton({
  label,
  iconSrc = "/icons/blue-plus.svg",
  className,
  onClick,
  "data-cy": dataCy,
}: StartNewChatButtonProps): JSX.Element {
  return (
    <div
      onClick={onClick}
      role="button"
      data-cy={dataCy}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick?.();
        }
      }}
      className={className ?? styles.container}
    >
      <Image src={iconSrc} alt="plus" width={15} height={15} />
      <div className={styles.label}>{label}</div>
    </div>
  );
}
