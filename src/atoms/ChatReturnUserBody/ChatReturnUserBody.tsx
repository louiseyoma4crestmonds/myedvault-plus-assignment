import { useEffect, useState } from "react";
import { getUnreadMessageCount } from "@/services/ws_actions";
import { getWebSocket } from "@/services/ws";
import styles from "./ChatReturnUserBody.module.css";

export default function ChatReturnUserBody(): JSX.Element {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    const socket = getWebSocket();
    if (!socket) return;
    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "unread_message_count") {
          if (typeof data.open_chat_users_count === "number") {
            setCount(data.open_chat_users_count);
          } else if (typeof data.count === "number") {
            setCount(data.count);
          }
        }
      } catch (error) {
        JSON.stringify(error);
      }
    };
    socket.addEventListener("message", handleMessage);
    getUnreadMessageCount();
    return () => {
      socket.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <div className={styles.style1}>
      You have {count} open chat, please click on any to continue the
      conversation and collaboration or start a new chat!
    </div>
  );
}
