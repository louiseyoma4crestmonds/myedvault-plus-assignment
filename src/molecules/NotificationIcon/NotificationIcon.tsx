import Image from "next/image";
import styles from "./NotificationIcon.module.css";
import NotificationSignal from "../../atoms/NotificationSignal";

interface NotificationIconProps {
  onClick?: () => void;
}

export default function NotificationIcon({
  onClick,
}: NotificationIconProps): JSX.Element {
  return (
    <button
      className={styles.notificationiconstyle}
      onClick={onClick}
      aria-label="Notifications"
      data-cy="notification-icon"
    >
      <Image
        className={styles.notificationimage}
        width={26}
        height={26}
        alt=""
        src="/icons/notification-icon.svg"
      />
      <NotificationSignal />
    </button>
  );
}
