import ChatSearchResultsTitle from "@/atoms/ChatSearchResultsTitle";
import ChatSearchResultsCount from "@/atoms/ChatSearchResultsCount";
import ChatSearchCloseIcon from "@/atoms/ChatSearchCloseIcon";
import { ChatSearchHeaderProps } from "./ChatSearchHeader.types";
import styles from "./ChatSearchHeader.module.css";

export default function ChatSearchHeader({
  count,
  onClose,
}: ChatSearchHeaderProps) {
  return (
    <div className={styles.container}>
      <div className={styles.leftCol}>
        <ChatSearchResultsTitle />
        <ChatSearchResultsCount count={count} />
      </div>
      <ChatSearchCloseIcon onClick={onClose} />
    </div>
  );
}
