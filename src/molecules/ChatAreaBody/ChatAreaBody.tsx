import React, { useEffect, useState, useRef } from "react";
import DateSeparator from "@/atoms/DateSeparator";
import LastReadSeparator from "@/atoms/LastReadSeparator";
import MessageBubble from "@/atoms/MessageBubble";
import { getWebSocket } from "@/services/ws";
import { getMessages, markMessagesRead } from "@/services/ws_actions";
import { ChatAreaBodyProps, Message } from "./ChatAreaBody.types";
import styles from "./ChatAreaBody.module.css";

function ChatAreaBody({ targetEmail, highlightMessageId }: ChatAreaBodyProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [firstUnreadMessageId, setFirstUnreadMessageId] = useState<
    string | null
  >(null);
  const hasMarkedReadRef = useRef(false);
  const messagesRef = useRef<Message[]>(messages);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeHighlightId, setActiveHighlightId] = useState<string | null>(
    null
  );

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    if (!highlightMessageId) {
      setActiveHighlightId(null);
      return;
    }

    // Just set highlight
    setActiveHighlightId(highlightMessageId);

    // Remove highlight after 10 seconds
    const clearId = setTimeout(() => {
      setActiveHighlightId(null);
    }, 5000);

    return () => {
      clearTimeout(clearId);
    };
  }, [highlightMessageId]);

  useEffect(() => {
    if (!activeHighlightId) return;
    const container = containerRef.current;
    if (!container) return;

    const scrollToMessage = () => {
      const el = container.querySelector(
        `[data-message-id="${activeHighlightId}"]`
      ) as HTMLElement | null;
      if (!el) return false;
      const targetTop =
        el.offsetTop - container.clientHeight / 2 + el.clientHeight / 2;
      container.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      return true;
    };

    // Try immediately first (messages already loaded)
    if (scrollToMessage()) return;

    // Otherwise observe the container for DOM changes and retry
    const observer = new MutationObserver(() => {
      if (scrollToMessage()) {
        observer.disconnect();
      }
    });

    observer.observe(container, { childList: true, subtree: true });

    // Safety cleanup after 5s
    const timeout = setTimeout(() => observer.disconnect(), 5000);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [activeHighlightId]);

  useEffect(() => {
    setMessages([]);
    setFirstUnreadMessageId(null);
    hasMarkedReadRef.current = false;
    messagesRef.current = [];

    const socket = getWebSocket();
    if (!socket || !targetEmail) return;

    const loggedInEmail =
      typeof window !== "undefined"
        ? sessionStorage.getItem("email") || ""
        : "";

    const toTime = (ts?: string, fallback?: string) => {
      if (fallback) return fallback;
      if (!ts) return "";
      try {
        const d = new Date(ts);
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      } catch {
        return "";
      }
    };

    const toDate = (ts?: string, fallback?: string) => {
      if (fallback) return fallback;
      if (!ts) return "";
      try {
        const d = new Date(ts);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      } catch {
        return "";
      }
    };

    const handleMessage = (event: MessageEvent) => {
      try {
        const payload = JSON.parse(event.data);
        if (payload.type === "messages" && Array.isArray(payload.data)) {
          const raw = payload.data;

          if (raw.length === 0) {
            return;
          }

          const firstMsg = raw[0];
          const senderEmail =
            firstMsg.sender_email ?? firstMsg.sender?.email ?? "";
          const receiverEmail =
            firstMsg.receiver_email ?? firstMsg.receiver?.email ?? "";

          if (senderEmail !== targetEmail && receiverEmail !== targetEmail) {
            return;
          }

          const normalized = raw.map((m: any) => {
            const msgSenderEmail: string =
              m.sender_email ?? m.sender?.email ?? "";
            const ts: string | undefined = m.timestamp;
            const time = toTime(ts, m.formatted_time);
            const dateStr = toDate(ts, m.formatted_date);
            return {
              id: String(m.id ?? `${msgSenderEmail}-${ts ?? Math.random()}`),
              content: String(m.message ?? ""),
              time,
              isSender: msgSenderEmail === loggedInEmail,
              isRead: typeof m.is_read === "boolean" ? m.is_read : undefined,
              dateStr,
            };
          }) as Array<{
            id: string;
            content: string;
            time: string;
            isSender: boolean;
            isRead?: boolean;
            dateStr: string;
          }>;

          // Check if new message is sent by me (to clear separator)
          const lastMessage = normalized[normalized.length - 1];
          if (lastMessage && lastMessage.isSender) {
            setFirstUnreadMessageId(null);
          }

          // Identify first unread message from sender ONLY ONCE per session/load
          if (!hasMarkedReadRef.current) {
            const firstUnread = normalized.find(
              (m) => !m.isSender && m.isRead === false
            );
            if (firstUnread) {
              setFirstUnreadMessageId(firstUnread.id);

              // Collect all unread IDs to mark as read
              const unreadIds = normalized
                .filter((m) => !m.isSender && m.isRead === false)
                .map((m) => parseInt(m.id, 10))
                .filter((id) => !Number.isNaN(id));

              if (unreadIds.length > 0 && targetEmail) {
                markMessagesRead(targetEmail, unreadIds);
                hasMarkedReadRef.current = true;
              }
            }
          }

          const withSeparators: Message[] = [];
          let lastDate = "";
          normalized.forEach((n) => {
            if (n.dateStr && n.dateStr !== lastDate) {
              withSeparators.push({
                id: `date-${n.dateStr}`,
                content: (() => {
                  const d = new Date(n.dateStr);
                  const today = new Date();
                  const yesterday = new Date();
                  yesterday.setDate(today.getDate() - 1);
                  if (d.toDateString() === today.toDateString()) return "Today";
                  if (d.toDateString() === yesterday.toDateString())
                    return "Yesterday";
                  return n.dateStr;
                })(),
                time: "",
                isSender: false,
                type: "date",
              });
              lastDate = n.dateStr;
            }
            withSeparators.push({
              id: n.id,
              content: n.content,
              time: n.time,
              isSender: n.isSender,
              isRead: n.isRead,
              type: "message",
            });
          });

          setMessages(withSeparators);
        }

        if (payload.type === "chat_message" && payload.data) {
          const m = payload.data;
          const senderEmail: string = m.sender_email ?? "";
          const receiverEmail: string = m.receiver_email ?? "";

          if (senderEmail !== targetEmail && receiverEmail !== targetEmail) {
            return;
          }

          const ts: string | undefined = m.timestamp;
          const time = toTime(ts, undefined);
          const dateStr = toDate(ts, undefined);
          const isSender = senderEmail === loggedInEmail;
          const incomingMsgId = Number(m.id);

          // If I sent it, clear the unread separator
          if (isSender) {
            setFirstUnreadMessageId(null);
          }

          // Auto-mark as read if it's an incoming message for the open chat
          if (!isSender) {
            const unreadPrevIds = (messagesRef.current || [])
              .filter(
                (msg) =>
                  msg.type === "message" &&
                  !msg.isSender &&
                  msg.isRead === false
              )
              .map((msg) => Number(msg.id))
              .filter((id) => !Number.isNaN(id));
            const idsToMark = [
              ...unreadPrevIds,
              ...(Number.isFinite(incomingMsgId) ? [incomingMsgId] : []),
            ];
            if (idsToMark.length > 0 && targetEmail) {
              markMessagesRead(targetEmail, idsToMark);
              setFirstUnreadMessageId(null);
            }
          }

          setMessages((prev) => {
            const newMsg: Message = {
              id: String(m.id ?? `${senderEmail}-${ts ?? Math.random()}`),
              content: String(m.message ?? ""),
              time,
              isSender,
              isRead: !isSender
                ? true
                : typeof m.is_read === "boolean"
                  ? m.is_read
                  : undefined,
              type: "message",
              dateStr,
            } as any;

            // Find the last date separator already in the list
            const lastDateSeparator = [...prev]
              .reverse()
              .find((msg) => msg.type === "date");
            const lastDateInList = lastDateSeparator
              ? (lastDateSeparator.id as string).replace("date-", "")
              : null;

            const shouldAddDateSeparator = lastDateInList !== dateStr;

            const newMessages = !isSender
              ? prev.map((pm) =>
                  pm.type === "message" && !pm.isSender
                    ? { ...pm, isRead: true }
                    : pm
                )
              : [...prev];
            if (shouldAddDateSeparator) {
              newMessages.push({
                id: `date-${dateStr}`,
                content: (() => {
                  const d = new Date(dateStr);
                  const today = new Date();
                  const yesterday = new Date();
                  yesterday.setDate(today.getDate() - 1);
                  if (d.toDateString() === today.toDateString()) return "Today";
                  if (d.toDateString() === yesterday.toDateString())
                    return "Yesterday";
                  return dateStr;
                })(),
                time: "",
                isSender: false,
                type: "date",
              });
            }

            newMessages.push(newMsg);
            return newMessages;
          });
        }
      } catch {
        Math.abs(0);
      }
    };

    getMessages(targetEmail);

    socket.addEventListener("message", handleMessage);
    return () => {
      socket.removeEventListener("message", handleMessage);
    };
  }, [targetEmail]);

  return (
    <div ref={containerRef} className={`${styles.container} custom-scrollbar`}>
      {messages.map((msg) => {
        if (msg.type === "date") {
          return <DateSeparator key={msg.id} content={msg.content} />;
        }
        return (
          <div
            key={msg.id}
            className={styles.messageGroup}
            data-message-id={msg.type === "message" ? msg.id : undefined}
          >
            {/* Show separator if this message matches the first unread ID we captured */}
            {firstUnreadMessageId === msg.id && <LastReadSeparator />}
            {/* Fallback to original logic if no captured ID */}
            {!firstUnreadMessageId && !msg.isSender && msg.isRead === false && (
              <LastReadSeparator />
            )}

            <MessageBubble
              content={msg.content}
              time={msg.time}
              isSender={msg.isSender}
              highlight={msg.type === "message" && activeHighlightId === msg.id}
            />
          </div>
        );
      })}
    </div>
  );
}

export default ChatAreaBody;
