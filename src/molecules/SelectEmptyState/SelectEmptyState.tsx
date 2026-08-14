import Image from "next/image";
import { EmptyStateProps } from "./SelectEmptyState.types";
import styles from "./SelectEmptyState.module.css";

export default function SelectEmptyState({
  iconSrc = "/icons/messages.svg",
  iconAlt = "chat",
  iconWidth = 164,
  iconHeight = 164,
  title = "No Chat History!",
  description = "No chats available. Start a new conversation from the list on the left.",
  className,
}: EmptyStateProps): JSX.Element {
  return (
    <div className={`${styles.container} ${className ?? ""}`}>
      <div className={styles.contentWrapper}>
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={iconWidth}
          height={iconHeight}
        />

        <div className={styles.textWrapper}>
          <h2 className={styles.title}>{title}</h2>

          <p className={styles.description}>{description}</p>
        </div>
      </div>
    </div>
  );
}
