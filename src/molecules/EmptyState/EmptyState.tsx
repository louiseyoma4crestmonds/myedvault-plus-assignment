import Image from "next/image";
import { useEffect, useState } from "react";
import ChatReturnUser from "@/molecules/ChatReturnUser/ChatReturnUser";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import { getWebSocket } from "@/services/ws";
import { getChatHistoryStatus } from "@/services/ws_actions";
import { EmptyStateProps } from "./EmptyState.types";
import styles from "./EmptyState.module.css";

export default function EmptyState({
  iconSrc = "/icons/messages.svg",
  iconAlt = "chat",
  iconWidth = 164,
  iconHeight = 164,
  title = "No Chat History!",
  description = "No chats available. Start a new conversation from the list on the left. Select 'Start New Chat' to begin.",
  className,
  hasExistingChat,
}: EmptyStateProps): JSX.Element {
  const [computedHasHistory, setComputedHasHistory] = useState<boolean | null>(
    null
  );
  const [statusRequested, setStatusRequested] = useState(false);
  const [isDelayComplete, setIsDelayComplete] = useState(false);

  useEffect(() => {
    const socket = getWebSocket();
    if (!socket) {
      const pollId = setInterval(() => {
        const s = getWebSocket();
        if (s) {
          clearInterval(pollId);
          setStatusRequested(true);
          getChatHistoryStatus();
        }
      }, 200);
      const failId = setTimeout(() => {
        clearInterval(pollId);
        setStatusRequested(true);
        setComputedHasHistory(false);
      }, 3000);
      return () => {
        clearInterval(pollId);
        clearTimeout(failId);
      };
    }

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "chat_history_status") {
          setComputedHasHistory(!!data.status);
        }
      } catch {
        // Ignore invalid JSON
      }
    };

    socket.addEventListener("message", handleMessage);
    setStatusRequested(true);
    getChatHistoryStatus();

    return () => {
      socket.removeEventListener("message", handleMessage);
    };
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setIsDelayComplete(true), 300);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!statusRequested) return;
    if (computedHasHistory !== null) return;
    const timeoutId = setTimeout(() => {
      setComputedHasHistory(false);
    }, 3000);
    return () => clearTimeout(timeoutId);
  }, [statusRequested, computedHasHistory]);

  if (!isDelayComplete || !statusRequested || computedHasHistory === null) {
    return (
      <div className={`${styles.container} ${className ?? ""}`}>
        <LoadingSpinner size={48} minHeight="200px" />
      </div>
    );
  }

  if (hasExistingChat || computedHasHistory) {
    return <ChatReturnUser />;
  }

  return (
    <div className={`${styles.container} ${className ?? ""}`}>
      <div className={styles.contentWrapper}>
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={iconWidth}
          height={iconHeight}
          priority
        />
        <div className={styles.textWrapper}>
          <div className={styles.title}>{title}</div>
          <div className={styles.description}>{description}</div>
        </div>
      </div>
    </div>
  );
}
