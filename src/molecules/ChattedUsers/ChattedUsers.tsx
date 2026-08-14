import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/router";
import ChatUserAvatar from "@/atoms/ChatUserAvatar";
import ChatUserName from "@/atoms/ChatUserName";
import ChatUserRole from "@/atoms/ChatUserRole";
import MoreIcon from "@/atoms/MoreIcon/MoreIcon";
import UnreadBadge from "@/atoms/UnreadBadge";
import StartChatWidget from "@/atoms/StartChatWidget/StartChatWidget";
import Image from "next/image";
import {
  getChattedUsers,
  getMessages,
  markMessagesRead,
} from "@/services/ws_actions";
import { getWebSocket } from "@/services/ws";
import { formatChatTime } from "@/utils/dateUtils";
import { ChatUsersProps, ChatUser } from "./ChattedUsers.types";
import styles from "./ChattedUsers.module.css";

export default function ChattedUsers({
  onUserClick,
  selectedUserId,
  truncateChars = 27,
  onStartNewChat,
  onMoreClick,
  searchQuery,
  activeMoreUserId,
  newChatUser,
}: ChatUsersProps): JSX.Element {
  const [users, setUsers] = useState<ChatUser[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [, setTick] = useState(0); // State to trigger re-render every minute
  const [localActiveMoreUserId, setLocalActiveMoreUserId] = useState<
    number | null
  >(null);
  const [swipedUserId, setSwipedUserId] = useState<number | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [dragStartX, setDragStartX] = useState<number | null>(null);
  const REVEAL_PX = isMobile ? 80 : 48;
  const THRESHOLD_PX = isMobile ? 40 : 24;

  useEffect(() => {
    let socket = getWebSocket();
    let interval: NodeJS.Timeout | null = null;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "chatted_users" && Array.isArray(data.data)) {
          const loggedInEmail =
            typeof window !== "undefined"
              ? sessionStorage.getItem("email") || ""
              : "";
          const pinnedSet = new Set<string>(
            Array.isArray(data.pinned_profiles) ? data.pinned_profiles : []
          );
          const mappedUsers: ChatUser[] = data.data.map((u: any) => ({
            id: u.id,
            name: `${u.first_name} ${u.last_name}`,
            role: u.role || "User", // Assuming role comes from backend, otherwise default
            message: (() => {
              const msg =
                (u.last_message && typeof u.last_message === "object"
                  ? u.last_message.message
                  : undefined) ??
                u.last_message ??
                "";
              const senderEmail =
                u.last_message_sender_email ??
                (u.last_message && typeof u.last_message === "object"
                  ? (u.last_message.sender_email ?? u.last_message.sender)
                  : undefined) ??
                "";
              const isFromYou =
                Boolean(loggedInEmail) &&
                Boolean(senderEmail) &&
                senderEmail === loggedInEmail;
              return isFromYou ? `You: ${String(msg)}` : String(msg);
            })(),
            avatar: "/icons/avatarSample.svg", // Default avatar
            time: u.last_message_time || "", // Assuming last_message_time comes from backend
            status: u.is_online ? "online" : "offline",
            email: u.email,
            isPinned: Boolean(
              u.is_pinned || (u.email && pinnedSet.has(u.email))
            ),
            unreadCount:
              typeof u.unread_count === "number" ? u.unread_count : 0,
            isMarkedUnread: Boolean(u.is_marked_unread),
          }));
          setUsers(mappedUsers);
          mappedUsers.forEach((u) => {
            if (u.email && !u.message) {
              getMessages(u.email);
            }
          });
        }
        if (data.type === "messages" && Array.isArray(data.data)) {
          const loggedInEmail =
            typeof window !== "undefined"
              ? sessionStorage.getItem("email") || ""
              : "";
          const raw = data.data;
          if (raw.length > 0) {
            const last = raw[raw.length - 1];
            const senderEmail: string =
              last.sender_email ?? last.sender?.email ?? "";
            const receiverEmail: string =
              last.receiver_email ?? last.receiver?.email ?? "";
            const partnerEmail =
              senderEmail === loggedInEmail ? receiverEmail : senderEmail;
            const msgText = String(last.message ?? "");
            const timeStr = last.timestamp || "";
            const isFromYou = senderEmail === loggedInEmail;
            const display = isFromYou ? `You: ${msgText}` : msgText;
            setUsers((prev) =>
              prev.map((u) =>
                u.email && partnerEmail && u.email === partnerEmail
                  ? { ...u, message: display, time: timeStr }
                  : u
              )
            );
          }
        }
        if (data.type === "presence_update" && typeof data.email === "string") {
          try {
            getChattedUsers();
            getMessages(data.email);
          } catch {
            // Ignore error
          }
        }
        if (data.type === "messages_unread_update") {
          getChattedUsers();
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
          getChattedUsers();
        } else {
          socket.addEventListener("open", () => getChattedUsers());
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

  useEffect(() => {
    const update = () =>
      setIsMobile(typeof window !== "undefined" && window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);

    // Update time every minute
    const timer = setInterval(() => {
      setTick((t) => t + 1);
    }, 60000);

    return () => {
      window.removeEventListener("resize", update);
      clearInterval(timer);
    };
  }, []);

  const router = useRouter();

  useEffect(() => {
    const userIdFromQuery = router.query.userId;
    if (userIdFromQuery && (users.length > 0 || newChatUser)) {
      const targetUserId = parseInt(userIdFromQuery as string, 10);
      let userToSelect = users.find((u) => u.id === targetUserId);
      if (!userToSelect && newChatUser?.id === targetUserId) {
        userToSelect = newChatUser;
      }

      if (userToSelect && selectedUserId !== targetUserId) {
        if (userToSelect.isMarkedUnread && userToSelect.email) {
          markMessagesRead(userToSelect.email);
          setTimeout(() => {
            getChattedUsers();
          }, 150);
        }
        onUserClick?.(userToSelect);

        // Clear the query parameter after processing so it doesn't force re-selection
        const { userId: removedUserId, ...remainingQuery } = router.query;
        router.replace(
          {
            pathname: router.pathname,
            query: remainingQuery,
          },
          undefined,
          { shallow: true }
        );
      }
    }
  }, [
    router.query.userId,
    users,
    selectedUserId,
    onUserClick,
    newChatUser,
    router,
  ]);

  const normalizedQuery = (searchQuery ?? "").trim().toLowerCase();

  const allUsers = useMemo(() => {
    if (newChatUser && !users.some((u) => u.id === newChatUser.id)) {
      return [newChatUser, ...users];
    }
    return users;
  }, [users, newChatUser]);

  const filteredUsers = normalizedQuery
    ? allUsers.filter((u) => {
        const name = (u.name ?? "").toLowerCase();
        const role = (u.role ?? "").toLowerCase();
        const email = (u.email ?? "").toLowerCase();
        const message = (u.message ?? "").toLowerCase();
        return (
          name.includes(normalizedQuery) ||
          role.includes(normalizedQuery) ||
          email.includes(normalizedQuery) ||
          message.includes(normalizedQuery)
        );
      })
    : allUsers;

  return (
    <div className={styles.container}>
      <div className={`${styles.scrollArea} custom-scrollbar`}>
        {/** Determine selected index to remove adjacent borders */}
        {(() => {
          const selectedIndex = filteredUsers.findIndex(
            (u) => u.id === selectedUserId
          );
          return filteredUsers.map((user, index) => {
            const isSelected = user.id === selectedUserId;
            const isPrevOfSelected = index === selectedIndex - 1;
            const isMoreActiveMobile =
              isMobile &&
              ((typeof activeMoreUserId === "number" &&
                activeMoreUserId === user.id) ||
                localActiveMoreUserId === user.id);
            const isSwiped = isMobile && swipedUserId === user.id;
            const offsetPx = isSwiped
              ? swipeOffset
              : isMoreActiveMobile
                ? REVEAL_PX
                : 0;
            return (
              <div
                key={user.id}
                className={`${styles.itemWrapper} ${
                  isMobile ? styles.itemWrapperMobile : ""
                }`}
              >
                {isMobile && (
                  <div
                    className={`absolute right-0 top-2 bottom-0 flex justify-center items-center cursor-pointer z-0`}
                    style={{
                      width: `${REVEAL_PX}px`,
                      visibility: offsetPx > 0 ? "visible" : "hidden",
                      backgroundColor: isMoreActiveMobile
                        ? "#D2C5EF99"
                        : "#F5F5F5",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      const rect = (
                        e.currentTarget as HTMLDivElement
                      ).getBoundingClientRect();
                      onMoreClick?.({
                        userId: user.id,
                        email: user.email,
                        isPinned: user.isPinned,
                        unreadCount: user.unreadCount,
                        isMarkedUnread: user.isMarkedUnread,
                        rect: {
                          top: rect.top,
                          left: rect.left,
                          right: rect.right,
                          bottom: rect.bottom,
                          width: rect.width,
                          height: rect.height,
                        },
                      });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.stopPropagation();
                        const rect = (
                          e.currentTarget as HTMLDivElement
                        ).getBoundingClientRect();
                        onMoreClick?.({
                          userId: user.id,
                          email: user.email,
                          isPinned: user.isPinned,
                          unreadCount: user.unreadCount,
                          isMarkedUnread: user.isMarkedUnread,
                          rect: {
                            top: rect.top,
                            left: rect.left,
                            right: rect.right,
                            bottom: rect.bottom,
                            width: rect.width,
                            height: rect.height,
                          },
                        });
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    data-cy={`chatted-user-more-mobile-${user.email}`}
                  >
                    <MoreIcon
                      active={isMoreActiveMobile}
                      width={isMobile ? 32 : 20}
                      height={isMobile ? 32 : 20}
                    />
                  </div>
                )}
                <div
                  className={[
                    "group",
                    styles.itemRowBase,
                    isMobile ? styles.itemRowMobileZ : "",
                    isSelected ? styles.itemRowSelected : styles.itemRowDefault,
                    !isSelected &&
                      (isPrevOfSelected
                        ? styles.itemRowNoBorder
                        : styles.itemRowBorder),
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => {
                    if (user.isMarkedUnread && user.email) {
                      markMessagesRead(user.email);
                    }
                    setTimeout(() => {
                      getChattedUsers();
                    }, 150);
                    onUserClick?.(user);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      if (user.isMarkedUnread && user.email) {
                        markMessagesRead(user.email);
                      }
                      setTimeout(() => {
                        getChattedUsers();
                      }, 150);
                      onUserClick?.(user);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  data-cy={`chatted-user-item-${user.email}`}
                  style={
                    isMobile
                      ? {
                          transform: `translateX(-${offsetPx}px)`,
                          transition: "transform 200ms ease",
                        }
                      : undefined
                  }
                  onTouchStart={(e) => {
                    if (!isMobile) return;
                    const x =
                      e.touches && e.touches[0] ? e.touches[0].clientX : 0;
                    setLocalActiveMoreUserId(null);
                    setSwipedUserId(user.id);
                    setDragStartX(x);
                    setSwipeOffset(0);
                  }}
                  onTouchMove={(e) => {
                    if (!isMobile) return;
                    if (dragStartX === null || swipedUserId !== user.id) return;
                    const x =
                      e.touches && e.touches[0] ? e.touches[0].clientX : 0;
                    const delta = dragStartX - x;
                    setSwipeOffset(delta > 0 ? Math.min(delta, REVEAL_PX) : 0);
                  }}
                  onTouchEnd={() => {
                    if (!isMobile) return;
                    if (swipedUserId !== user.id) return;
                    const final = swipeOffset;
                    if (final >= THRESHOLD_PX) {
                      setLocalActiveMoreUserId(user.id);
                      setSwipeOffset(REVEAL_PX);
                    } else {
                      setSwipeOffset(0);
                    }
                    setDragStartX(null);
                  }}
                  onTouchCancel={() => {
                    if (!isMobile) return;
                    if (swipedUserId !== user.id) return;
                    const final = swipeOffset;
                    if (final >= THRESHOLD_PX) {
                      setLocalActiveMoreUserId(user.id);
                      setSwipeOffset(REVEAL_PX);
                    } else {
                      setSwipeOffset(0);
                    }
                    setDragStartX(null);
                  }}
                >
                  <ChatUserAvatar
                    name={user.name}
                    avatar={user.avatar}
                    status={user.status}
                  />
                  <div className={styles.contentCol}>
                    <ChatUserName name={user.name} />
                    <div className={styles.subtitleRow}>
                      <ChatUserRole
                        role={
                          user.message.length > truncateChars
                            ? `${user.message.slice(0, truncateChars)}...`
                            : user.message
                        }
                      />
                    </div>
                  </div>
                  <div className={`${styles.rightCol} group-hover:right-8`}>
                    <div className={styles.timeText}>
                      {formatChatTime(user.time)}
                    </div>
                    <div className={styles.badgePinRow}>
                      {!isSelected &&
                      user.unreadCount &&
                      user.unreadCount > 0 ? (
                        <UnreadBadge count={user.unreadCount} />
                      ) : !isSelected && user.isMarkedUnread ? (
                        <UnreadBadge count="" />
                      ) : null}
                      {user.isPinned && (
                        <Image
                          src="/icons/pin.svg"
                          alt="pin"
                          width={16}
                          height={16}
                        />
                      )}
                    </div>
                  </div>

                  {!isMobile && (
                    <div
                      className={`${styles.moreIconContainer} group-hover:visible`}
                      style={
                        !isMobile &&
                        typeof activeMoreUserId === "number" &&
                        activeMoreUserId === user.id
                          ? { backgroundColor: "#D2C5EF99" }
                          : undefined
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        const rect = (
                          e.currentTarget as HTMLDivElement
                        ).getBoundingClientRect();
                        onMoreClick?.({
                          userId: user.id,
                          email: user.email,
                          isPinned: user.isPinned,
                          unreadCount: user.unreadCount,
                          isMarkedUnread: user.isMarkedUnread,
                          rect: {
                            top: rect.top,
                            left: rect.left,
                            right: rect.right,
                            bottom: rect.bottom,
                            width: rect.width,
                            height: rect.height,
                          },
                        });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.stopPropagation();
                          const rect = (
                            e.currentTarget as HTMLDivElement
                          ).getBoundingClientRect();
                          onMoreClick?.({
                            userId: user.id,
                            email: user.email,
                            isPinned: user.isPinned,
                            unreadCount: user.unreadCount,
                            isMarkedUnread: user.isMarkedUnread,
                            rect: {
                              top: rect.top,
                              left: rect.left,
                              right: rect.right,
                              bottom: rect.bottom,
                              width: rect.width,
                              height: rect.height,
                            },
                          });
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      data-cy={`chatted-user-more-${user.email}`}
                    >
                      <MoreIcon
                        active={
                          !isMobile &&
                          typeof activeMoreUserId === "number" &&
                          activeMoreUserId === user.id
                        }
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          });
        })()}
      </div>
      <div className={styles.startChatWidgetPos}>
        <StartChatWidget onClick={onStartNewChat} />
      </div>
    </div>
  );
}
