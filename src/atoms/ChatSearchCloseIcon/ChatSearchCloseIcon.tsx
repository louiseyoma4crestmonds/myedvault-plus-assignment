import Image from "next/image";
import { ChatSearchCloseIconProps } from "./ChatSearchCloseIcon.types";
import styles from "./ChatSearchCloseIcon.module.css";

export default function ChatSearchCloseIcon({
  onClick,
  src = "/icons/chatcloseicon.svg",
  width = 24,
  height = 24,
  className,
}: ChatSearchCloseIconProps): JSX.Element {
  return (
    <button
      type="button"
      className={`${styles.button} ${className ?? ""}`.trim()}
      onClick={onClick}
      aria-label="Close"
    >
      <Image src={src} alt="close-icon" width={width} height={height} />
    </button>
  );
}
