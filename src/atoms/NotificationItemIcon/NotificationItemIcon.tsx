import React from "react";
import Image from "next/image";
import { getNotificationIcon } from "@/utils/notificationIconMap";
import styles from "./NotificationItemIcon.module.css";

interface NotificationItemIconProps {
  isIndigoBg?: boolean;
  category?: string;
  topic?: string;
}

export default function NotificationItemIcon({
  isIndigoBg,
  category,
  topic,
}: NotificationItemIconProps) {
  const iconSrc = getNotificationIcon(category, topic);

  return (
    <div
      className={`${styles.style1} ${isIndigoBg ? styles.style2 : styles.style3}`}
    >
      <Image src={iconSrc} alt="Notification Icon" width={28} height={28} />
    </div>
  );
}
