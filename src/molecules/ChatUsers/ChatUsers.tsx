import { useEffect, useState } from "react";
import ChatUserAvatar from "@/atoms/ChatUserAvatar";
import ChatUserName from "@/atoms/ChatUserName";
import ChatUserRole from "@/atoms/ChatUserRole";
import LoadingSpinner from "@/components/LoadingSpinner/LoadingSpinner";
import ChatNoSearchResult from "@/molecules/ChatNoSearchResult/ChatNoSearchResult";
import { getUsers } from "@/services/ws_actions";
import { getWebSocket } from "@/services/ws";
import { ChatUser, ChatUsersProps } from "./ChatUsers.types";
import styles from "./ChatUsers.module.css";

export default function ChatUsers({
  onUserClick,
  className,
  searchQuery,
}: ChatUsersProps): JSX.Element {
  const [users, setUsers] = useState<ChatUser[]>([]);

  useEffect(() => {
    let socket = getWebSocket();
    let interval: NodeJS.Timeout | null = null;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "users" && Array.isArray(data.data)) {
          const mappedUsers: ChatUser[] = data.data.map((u: any) => ({
            id: u.id,
            name: `${u.first_name} ${u.last_name}`,
            role: u.role || "User",
            avatar: "/icons/avatarSample.svg", // Default avatar
            status: u.is_online ? "online" : "offline",
            email: u.email,
          }));
          setUsers(mappedUsers);
        }
        if (data.type === "presence_update" && typeof data.email === "string") {
          try {
            getUsers();
          } catch {
            // Ignore error
          }
        }
      } catch {
        // console.error("Error parsing websocket message", error);
      }
    };

    const setupSocket = () => {
      socket = getWebSocket();
      if (socket) {
        socket.addEventListener("message", handleMessage);
        if (socket.readyState === WebSocket.OPEN) {
          getUsers();
        } else {
          socket.addEventListener("open", () => getUsers());
        }
        if (interval) clearInterval(interval);
      }
    };

    if (socket) {
      setupSocket();
    } else {
      interval = setInterval(setupSocket, 500);
    }

    return () => {
      if (interval) clearInterval(interval);
      if (socket) {
        socket.removeEventListener("message", handleMessage);
      }
    };
  }, []);

  const normalizedQuery = (searchQuery ?? "").trim().toLowerCase();
  const filteredUsers = normalizedQuery
    ? users.filter((u) => {
        const name = (u.name ?? "").toLowerCase();
        const role = (u.role ?? "").toLowerCase();
        const email = (u.email ?? "").toLowerCase();
        return (
          name.includes(normalizedQuery) ||
          role.includes(normalizedQuery) ||
          email.includes(normalizedQuery)
        );
      })
    : users;

  return (
    <aside
      className={`${styles.container} custom-scrollbar ${className ?? ""}`}
    >
      <div className={styles.list}>
        {users.length === 0 ? (
          <LoadingSpinner minHeight="120px" />
        ) : filteredUsers.length === 0 && normalizedQuery ? (
          <div className="w-full h-[calc(100vh-11rem)] sm:h-[calc(100vh-17.8rem)] flex items-center justify-center">
            <ChatNoSearchResult />
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className={styles.userItem}
              onClick={() => onUserClick?.(user)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  onUserClick?.(user);
                }
              }}
              role="button"
              tabIndex={0}
              data-cy={`user-item-${user.email}`}
            >
              <ChatUserAvatar
                name={user.name}
                avatar={user.avatar}
                status={user.status}
              />
              <div className={styles.userInfo}>
                <ChatUserName name={user.name} />
                <ChatUserRole role={user.role} />
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
