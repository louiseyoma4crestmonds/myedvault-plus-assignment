import { ChatSearchResultsTitleProps } from "./ChatSearchResultsTitle.types";
import styles from "./ChatSearchResultsTitle.module.css";

export default function ChatSearchResultsTitle({
  title = "Search Results",
  className,
}: ChatSearchResultsTitleProps): JSX.Element {
  return (
    <h3 className={`${styles.title} ${className ?? ""}`.trim()}>{title}</h3>
  );
}
