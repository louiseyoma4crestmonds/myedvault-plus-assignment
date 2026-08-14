import ChatAreaHeader from "@/molecules/ChatAreaHeader";
import ChatAreaComposer from "@/molecules/ChatAreaComposer";
import ChatAreaBody from "@/molecules/ChatAreaBody";
import { useEffect, useState } from "react";
import { getWebSocket } from "@/services/ws";
import { Status, ChatAreaProps } from "./ChatArea.types";
import styles from "./ChatArea.module.css";

export default function ChatArea({
  user,
  onMessageSent,
  isHeaderMenuOpen,
  onHeaderMoreClick,
  onHeaderBackClick,
  highlightMessageId,
}: ChatAreaProps): JSX.Element {
  const [headerStatus, setHeaderStatus] = useState<Status>(user.status);

  useEffect(() => {
    setHeaderStatus(user.status);
    const socket = getWebSocket();
    if (!socket || !user.email) return;
    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (
          data.type === "presence_update" &&
          typeof data.email === "string" &&
          data.email === user.email &&
          typeof data.is_online === "boolean"
        ) {
          setHeaderStatus(data.is_online ? "online" : "offline");
        }
      } catch {
        // Ignore error
      }
    };
    socket.addEventListener("message", handleMessage);
    return () => {
      socket.removeEventListener("message", handleMessage);
    };
  }, [user.email, user.status]);

  return (
    <div className={styles.container}>
      <ChatAreaHeader
        name={user.name}
        role={user.role}
        avatar={user.avatar}
        status={headerStatus}
        targetEmail={user.email}
        isPinned={user.isPinned}
        isMoreMenuOpen={isHeaderMenuOpen}
        onMoreClick={onHeaderMoreClick}
        onBackClick={onHeaderBackClick}
      />

      <ChatAreaBody
        targetEmail={user.email}
        highlightMessageId={highlightMessageId}
      />

      <ChatAreaComposer
        onMessageSent={onMessageSent}
        targetEmail={user.email}
      />
    </div>
  );
}
