import { useEffect, useState } from "react";
import ChatNoSearchResult from "@/molecules/ChatNoSearchResult/ChatNoSearchResult";
import { getAllUserChats } from "@/services/ws_actions";
import { getWebSocket } from "@/services/ws";
import ChatSearchHeader from "@/molecules/ChatSearchHeader/ChatSearchHeader";
import ChatSearchMobileSection from "@/molecules/ChatSearchMobileSection/ChatSearchMobileSection";
import ChatSearchResultItem from "@/molecules/ChatSearchResultItem/ChatSearchResultItem";
import { ChatMessage, UserChat } from "./ChatSearchDetail.types";
import styles from "./ChatSearchDetail.module.css";

export default function ChatSearchDetail({
  onClose,
  searchQuery,
  onSearchChange,
  onClearSearch,
  onNavigateToMessage,
}: {
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClearSearch?: () => void;
  onNavigateToMessage: (payload: {
    user: {
      id: number;
      name: string;
      role: string;
      avatar: string;
      status: "online" | "offline" | "away";
      email?: string;
      isPinned?: boolean;
    };
    messageId: string;
  }) => void;
}) {
  const [chats, setChats] = useState<UserChat[]>([]);

  useEffect(() => {
    getAllUserChats();
  }, []);

  useEffect(() => {
    const socket = getWebSocket();

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "all_user_chats") {
          setChats(data.data || []);
        }
      } catch (error) {
        // ignore
      }
    };

    if (socket) {
      socket.addEventListener("message", handleMessage);
    }

    return () => {
      if (socket) {
        socket.removeEventListener("message", handleMessage);
      }
    };
  }, []);

  const lowerQuery = searchQuery.toLowerCase();
  const chatMatches =
    lowerQuery.trim() === ""
      ? []
      : (() => {
          const seen = new Set<string>();
          const results: { chat: UserChat; matchedMessage: ChatMessage }[] = [];
          chats.forEach((chat) => {
            const nameStr =
              `${chat.user.first_name ?? ""} ${chat.user.last_name ?? ""}`.toLowerCase();
            const nameMatch =
              chat.user.first_name?.toLowerCase().includes(lowerQuery) ||
              chat.user.last_name?.toLowerCase().includes(lowerQuery) ||
              nameStr.includes(lowerQuery);
            if (nameMatch && chat.messages.length > 0) {
              const latest = [...chat.messages].sort(
                (a, b) =>
                  new Date(b.timestamp).getTime() -
                  new Date(a.timestamp).getTime()
              )[0];
              const key = `${chat.user.id}-${latest.id}`;
              if (!seen.has(key)) {
                seen.add(key);
                results.push({ chat, matchedMessage: latest });
              }
            }
            chat.messages
              .filter((msg: ChatMessage) =>
                msg.message.toLowerCase().includes(lowerQuery)
              )
              .forEach((msg: ChatMessage) => {
                const key = `${chat.user.id}-${msg.id}`;
                if (!seen.has(key)) {
                  seen.add(key);
                  results.push({ chat, matchedMessage: msg });
                }
              });
          });
          return results.sort(
            (a, b) =>
              new Date(b.matchedMessage.timestamp).getTime() -
              new Date(a.matchedMessage.timestamp).getTime()
          );
        })();

  return (
    <div className={styles.container}>
      <ChatSearchHeader count={chatMatches.length} onClose={onClose} />

      <ChatSearchMobileSection
        searchQuery={searchQuery}
        onChange={onSearchChange}
        onClose={onClose}
        onClearSearch={onClearSearch}
        count={chatMatches.length}
      />

      <div
        className={
          chatMatches.length === 0
            ? `${styles.scrollAreaEmpty} custom-scrollbar scrollbar-gutter-stable`
            : `${styles.scrollArea} custom-scrollbar scrollbar-gutter-stable`
        }
      >
        {chatMatches.length === 0 ? (
          <ChatNoSearchResult
            variant={lowerQuery.trim() === "" ? "initial" : "no-results"}
          />
        ) : (
          <div className={styles.resultsWrapper}>
            {chatMatches.map(({ chat, matchedMessage }) => (
              <ChatSearchResultItem
                key={`${chat.user.id}-${matchedMessage.id}`}
                chat={chat}
                message={matchedMessage}
                onNavigateToMessage={onNavigateToMessage}
                onClose={onClose}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
