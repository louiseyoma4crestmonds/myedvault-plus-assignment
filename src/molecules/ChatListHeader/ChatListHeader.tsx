import ChatSearch from "@/molecules/ChatSearch/ChatSearch";
import { ChatListHeaderProps } from "./ChatListHeader.types";
import styles from "./ChatListHeader.module.css";

export default function ChatListHeader({
  placeholder,
  iconPosition,
  value,
  onChange,
  onFocus,
}: ChatListHeaderProps): JSX.Element {
  return (
    <div className={styles.container}>
      <ChatSearch
        className={styles.search}
        placeholder={placeholder}
        iconPosition={iconPosition}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
      />
    </div>
  );
}
