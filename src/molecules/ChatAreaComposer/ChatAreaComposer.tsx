import Image from "next/image";
import { useEffect, useState } from "react";
import ChatInputArea from "@/atoms/ChatInputArea";
import { sendMessage, getMessages } from "@/services/ws_actions";
import { ChatAreaComposerProps } from "./ChatAreaComposer.types";
import styles from "./ChatAreaComposer.module.css";

export default function ChatAreaComposer({
  onMessageSent,
  targetEmail,
}: ChatAreaComposerProps): JSX.Element {
  const [message, setMessage] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const update = () =>
      setIsMobile(typeof window !== "undefined" && window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const handleSend = () => {
    if (!message.trim() || !targetEmail) return;
    sendMessage(targetEmail, message.trim());
    getMessages(targetEmail);
    setMessage("");
    onMessageSent?.();
  };
  const isActiveMobile = isMobile && message.trim().length > 0;
  const isActiveDesktop = !isMobile && message.trim().length > 0;
  return (
    <div className={`${styles.container} chat-area-composer-shadow`}>
      <ChatInputArea value={message} onChange={setMessage} />
      <div
        className={styles.sendButton}
        onClick={handleSend}
        data-cy="chat-send-button"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleSend();
          }
        }}
        role="button"
        tabIndex={0}
        style={
          isActiveMobile
            ? { backgroundColor: "#4856DD" }
            : isActiveDesktop
              ? { backgroundColor: "#4856DD" }
              : undefined
        }
      >
        <Image
          width={20}
          height={20}
          src={
            message.trim().length > 0
              ? "/icons/send-2-2.svg"
              : "/icons/send-2.svg"
          }
          alt="send"
        />
      </div>
    </div>
  );
}
