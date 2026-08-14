import React from "react";
import NotificationItemTitle from "@/atoms/NotificationItemTitle";
import NotificationItemDescription from "@/atoms/NotificationItemDescription";
import NotificationItemTime from "@/atoms/NotificationItemTime";
import NotificationUnreadIndicator from "@/atoms/NotificationUnreadIndicator";
import NotificationItemIcon from "@/atoms/NotificationItemIcon";
import EmptyNotification from "@/molecules/EmptyNotification";
import styles from "./NotificationList.module.css";

interface NotificationListProps {
  activeTab: string;
  notifications: any[];
  onNotificationClick?: (
    id: number,
    application?: string,
    instanceId?: number,
    topic?: string
  ) => void;
}

export default function NotificationList({
  activeTab,
  notifications,
  onNotificationClick,
}: NotificationListProps) {
  const filteredNotifications =
    activeTab === "all"
      ? notifications
      : notifications.filter((n) => n.category === activeTab);

  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => (
            <button
              key={notif.id}
              onClick={() =>
                onNotificationClick?.(
                  notif.id,
                  notif.category,
                  notif.application_instance_id,
                  notif.topic
                )
              }
              className={`${styles.style3} ${notif.isIndigoBg ? styles.style4 : ""}`}
            >
              <div className={styles.style5}>
                <NotificationItemIcon
                  isIndigoBg={notif.isIndigoBg}
                  category={notif.category}
                  topic={notif.topic}
                />
                <div className={styles.style6}>
                  <NotificationItemTitle title={notif.title} />
                  <NotificationItemDescription
                    highlightText={notif.highlightText}
                    normalText={notif.normalText}
                    onHighlightClick={() =>
                      onNotificationClick?.(
                        notif.id,
                        notif.category,
                        notif.application_instance_id,
                        notif.topic
                      )
                    }
                  />
                </div>
              </div>
              <div className={styles.style7}>
                <NotificationItemTime time={notif.time} />
                {notif.isUnread && <NotificationUnreadIndicator />}
              </div>
            </button>
          ))
        ) : (
          <EmptyNotification />
        )}
      </div>
    </div>
  );
}
