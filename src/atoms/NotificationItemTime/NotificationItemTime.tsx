import React from "react";
import styles from "./NotificationItemTime.module.css";

interface NotificationItemTimeProps {
  time: string;
}

export default function NotificationItemTime({
  time,
}: NotificationItemTimeProps) {
  return <div className={styles.style1}>{time}</div>;
}
