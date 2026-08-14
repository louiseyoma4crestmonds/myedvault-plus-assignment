import StartNewChatButton from "@/molecules/StartNewChatButton";
import ChattedUsers from "@/molecules/ChattedUsers/ChattedUsers";
import ChatUsersOrganism from "@/organisms/ChatUsersOrganism";
import { useEffect, useState } from "react";
import { getChatHistoryStatus } from "@/services/ws_actions";
import { getWebSocket } from "@/services/ws";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import { StartNewChatProps } from "./StartNewChat.types";
import styles from "./StartNewChat.module.css";

export default function StartNewChat({
  title = "Start New Chat with Candidates",
  onStart,
  hasChatHistory = true,
  onShowUsersList,
  onUserSelected,
  onMoreClick,
  selectedUserId,
  searchQuery,
  showUsersList: controlledShowUsersList,
}: StartNewChatProps): JSX.Element {
  const [internalShowUsersList, setInternalShowUsersList] = useState(false);
  const [computedHasHistory, setComputedHasHistory] = useState<boolean>(
    hasChatHistory ?? true
  );
  const [loadingStart, setLoadingStart] = useState(false);

  const isControlled = controlledShowUsersList !== undefined;
  const showUsersList = isControlled
    ? controlledShowUsersList
    : internalShowUsersList;

  useEffect(() => {
    const socket = getWebSocket();
    if (!socket) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "chat_history_status") {
          // console.log("chat_history_status:", data);
          setComputedHasHistory(!!data.status);
        }
      } catch {
        // Ignore error
      }
    };

    socket.addEventListener("message", handleMessage);
    // console.log("Requesting chat history status");
    getChatHistoryStatus();

    return () => {
      socket.removeEventListener("message", handleMessage);
    };
  }, []);

  const handleShowUsersList = (show: boolean) => {
    if (!isControlled) {
      setInternalShowUsersList(show);
    }
    onShowUsersList?.(show);
  };

  if (computedHasHistory) {
    return showUsersList ? (
      <ChatUsersOrganism
        searchQuery={searchQuery}
        onUserClick={(user) => {
          handleShowUsersList(false);
          onUserSelected?.(user);
        }}
      />
    ) : (
      <ChattedUsers
        onStartNewChat={() => handleShowUsersList(true)}
        onMoreClick={onMoreClick}
        onUserClick={onUserSelected}
        selectedUserId={selectedUserId}
        searchQuery={searchQuery}
      />
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.title}>{title}</div>
        {loadingStart ? (
          <LoadingSpinner minHeight="120px" />
        ) : (
          <StartNewChatButton
            label="Start New Chat"
            onClick={() => {
              setLoadingStart(true);
              setTimeout(() => {
                onStart?.();
              }, 250);
            }}
            data-cy="start-new-chat-button"
          />
        )}
      </div>
    </div>
  );
}
