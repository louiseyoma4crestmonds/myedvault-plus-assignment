import { formatChatTime } from "@/utils/dateUtils";
import { ChatMessageTimeProps } from "./ChatMessageTime.types";
import styles from "./ChatMessageTime.module.css";

export default function ChatMessageTime({
  timestamp,
  className,
}: ChatMessageTimeProps): JSX.Element {
  return (
    <span className={`${styles.text} ${className ?? ""}`.trim()}>
      {formatChatTime(timestamp)}
    </span>
  );
}
