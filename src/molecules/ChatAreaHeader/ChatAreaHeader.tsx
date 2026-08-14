import ChatUserAvatar from "@/atoms/ChatUserAvatar";
import ChatUserName from "@/atoms/ChatUserName";
import ChatUserRole from "@/atoms/ChatUserRole";
import MoreIcon from "@/atoms/MoreIcon";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ChatAreaHeaderProps } from "./ChatAreaHeader.types";
import styles from "./ChatAreaHeader.module.css";

export default function ChatAreaHeader({
  name,
  avatar,
  status,
  targetEmail,
  isPinned,
  isMoreMenuOpen,
  onMoreClick,
  onBackClick,
}: ChatAreaHeaderProps): JSX.Element {
  const [isMobile, setIsMobile] = useState(false);
  const [isMoreActive, setIsMoreActive] = useState(false);

  useEffect(() => {
    const update = () =>
      setIsMobile(typeof window !== "undefined" && window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const handleMoreClick = (
    e: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (isMobile && !isMoreMenuOpen) {
      setIsMoreActive(true);
      setTimeout(() => setIsMoreActive(false), 300);
    }
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    onMoreClick?.({
      email: targetEmail,
      isPinned,
      rect: {
        top: rect.top,
        left: rect.left,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
      },
    });
  };

  return (
    <div className={`${styles.container} chat-area-header-shadow`}>
      <div
        className={styles.backButton}
        onClick={onBackClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            onBackClick?.();
          }
        }}
        role="button"
        tabIndex={0}
      >
        <Image
          src="/icons/arrow-left11.svg"
          alt={name}
          width={25}
          height={25}
          className={styles.backButtonImage}
        />
      </div>
      <ChatUserAvatar name={name} avatar={avatar} status={status} />
      <div className={styles.userInfo}>
        <div className={styles.userNameWrapper}>
          <ChatUserName name={name} />
        </div>
        <div className={styles.userRoleWrapper}>
          <ChatUserRole role={status === "online" ? "Online" : "Offline"} />
        </div>
      </div>
      <div
        className={styles.moreButton}
        style={
          isMobile && (isMoreActive || !!isMoreMenuOpen)
            ? { backgroundColor: "#D2C5EF99" }
            : !isMobile && !!isMoreMenuOpen
              ? { backgroundColor: "#D2C5EF99" }
              : undefined
        }
        onClick={handleMoreClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleMoreClick(e);
          }
        }}
        role="button"
        tabIndex={0}
      >
        <MoreIcon
          active={
            (isMobile && (isMoreActive || !!isMoreMenuOpen)) ||
            (!isMobile && !!isMoreMenuOpen)
          }
        />
      </div>
    </div>
  );
}
