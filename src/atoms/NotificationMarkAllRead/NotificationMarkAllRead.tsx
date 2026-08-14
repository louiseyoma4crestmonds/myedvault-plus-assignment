import React from "react";
import styles from "./NotificationMarkAllRead.module.css";

interface NotificationMarkAllReadProps {
  onClick?: () => void;
}

export default function NotificationMarkAllRead({
  onClick,
}: NotificationMarkAllReadProps) {
  return (
    <button
      onClick={onClick}
      className={styles.style1}
      aria-label="Mark all as read"
    >
      Mark All as Read
    </button>
  );
}
