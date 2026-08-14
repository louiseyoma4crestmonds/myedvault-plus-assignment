import ChatUserAvatar from "@/atoms/ChatUserAvatar";
import ChatUserRole from "@/atoms/ChatUserRole";
import ChatSearchMessageButton from "@/atoms/ChatSearchMessageButton";
import ChatMessageTime from "@/atoms/ChatMessageTime";
import { ChatSearchResultItemProps } from "./ChatSearchResultItem.types";
import styles from "./ChatSearchResultItem.module.css";

export default function ChatSearchResultItem({
  chat,
  message,
  onNavigateToMessage,
  onClose,
}: ChatSearchResultItemProps) {
  const handleNavigate = () => {
    const mappedUser = {
      id: chat.user.id,
      name: `${chat.user.first_name ?? ""} ${chat.user.last_name ?? ""}`.trim(),
      role: chat.user.role,
      avatar: "/icons/avatarSample.svg",
      status: chat.user.is_online ? ("online" as const) : ("offline" as const),
      email: chat.user.email,
      isPinned: false,
    };
    onNavigateToMessage({
      user: mappedUser,
      messageId: String(message.id),
    });
    onClose();
  };

  return (
    <div
      className={`${styles.container} cursor-pointer`}
      role="button"
      tabIndex={0}
      onClick={handleNavigate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handleNavigate();
        }
      }}
    >
      <div className={styles.leftWrapper}>
        <div className={styles.avatarWrapper}>
          <ChatUserAvatar
            name={`${chat.user.first_name ?? ""} ${chat.user.last_name ?? ""}`.trim()}
            avatar="/icons/avatarSample.svg"
            status={chat.user.is_online ? "online" : "offline"}
            size={40}
            className="w-10 h-10 sm:w-12 sm:h-12"
          />
        </div>
        <div className={styles.contentCol}>
          <ChatSearchMessageButton
            label={message.message}
            dataCy={`search-result-item-${chat.user.id}-${message.id}`}
            onClick={handleNavigate}
          />
          <ChatUserRole role={chat.user.role} />
        </div>
      </div>
      <ChatMessageTime timestamp={message.timestamp} />
    </div>
  );
}
