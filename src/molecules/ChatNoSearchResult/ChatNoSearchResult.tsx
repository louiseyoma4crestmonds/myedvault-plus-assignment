import Image from "next/image";
import { ChatNoSearchResultProps } from "./ChatNoSearchResult.types";
import styles from "./ChatNoSearchResult.module.css";

export default function ChatNoSearchResult({
  variant = "no-results",
}: ChatNoSearchResultProps) {
  const title =
    variant === "initial" ? "search for messages" : "No messages found";
  const subtitle =
    variant === "initial"
      ? "find messages and contacts by typing above"
      : "Try a different search term";
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <Image
          src="/icons/search.svg"
          alt="no-search-result"
          width={24}
          height={24}
        />
      </div>
      <div className={styles.textCol}>
        <div className={styles.title}>{title}</div>
        <div className={styles.subtitle}>{subtitle}</div>
      </div>
    </div>
  );
}
