import { ChatSearchMessageButtonProps } from "./ChatSearchMessageButton.types";
import styles from "./ChatSearchMessageButton.module.css";

export default function ChatSearchMessageButton({
  label,
  onClick,
  className,
  dataCy,
}: ChatSearchMessageButtonProps): JSX.Element {
  return (
    <button
      type="button"
      className={`${styles.button} ${className ?? ""}`.trim()}
      onClick={onClick}
      data-cy={dataCy}
    >
      {label}
    </button>
  );
}
