import { ChatSearchResultsCountProps } from "./ChatSearchResultsCount.types";
import styles from "./ChatSearchResultsCount.module.css";

export default function ChatSearchResultsCount({
  count,
  className,
}: ChatSearchResultsCountProps): JSX.Element {
  return (
    <p className={`${styles.text} ${className ?? ""}`.trim()}>
      Found {count} results
    </p>
  );
}
