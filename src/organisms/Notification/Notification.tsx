import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import NotificationHeader from "@/molecules/NotificationHeader";
import NotificationList from "@/molecules/NotificationList";
import { getWebSocket } from "@/services/ws";
import { getNotifications, markNotificationsRead } from "@/services/ws_actions";
import { formatNotificationDate } from "@/utils/dateUtils";
import { getNotificationRedirectPath } from "@/utils/notificationRedirection";
import styles from "./Notification.module.css";

export default function Notification({ onClose }: { onClose?: () => void }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("all");
  const [isClosing, setIsClosing] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    const socket = getWebSocket();

    const handleMessage = (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      if (data.type === "notifications_list") {
        const mappedNotifications = data.notifications.map((n: any) => ({
          id: n.id,
          title: n.topic,
          highlightText: "", // Topic is used as title, message as body
          normalText: n.message,
          time: formatNotificationDate(n.created_at), // Format the date
          isUnread: !n.is_read,
          isIndigoBg: !n.is_read,
          category: n.application, // Used for tab filtering
          application_instance_id: n.application_instance_id,
          topic: n.topic,
        }));
        setNotifications(mappedNotifications);
      } else if (data.type === "notifications_read_update") {
        // Update local state when notifications are marked as read
        const updatedIds = data.notification_ids;
        setNotifications((prev) =>
          prev.map((n) =>
            updatedIds.includes(n.id) || updatedIds.length === 0
              ? { ...n, isUnread: false, isIndigoBg: false }
              : n
          )
        );
      } else if (
        data.type === "send_notification" ||
        data.action === "send_notification"
      ) {
        // Fetch updated notifications when a new one arrives in real-time
        getNotifications();
      }
    };

    if (socket) {
      socket.addEventListener("message", handleMessage);
      // Request notifications when the component mounts or socket opens
      if (socket.readyState === WebSocket.OPEN) {
        getNotifications();
      } else {
        socket.addEventListener("open", () => getNotifications(), {
          once: true,
        });
      }
    }

    return () => {
      if (socket) {
        socket.removeEventListener("message", handleMessage);
      }
    };
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      if (onClose) onClose();
    }, 300); // Wait for animation duration (300ms)
  };

  const handleMarkAllRead = () => {
    // Find all unread notifications in current active tab or all
    const unreadNotifications = notifications.filter(
      (n) => n.isUnread && (activeTab === "all" || n.category === activeTab)
    );

    if (unreadNotifications.length > 0) {
      const ids = unreadNotifications.map((n) => n.id);
      markNotificationsRead(ids);
    } else if (activeTab === "all" && notifications.some((n) => n.isUnread)) {
      // Fallback to mark everything if 'all' is selected and there are unread items
      markNotificationsRead([]);
    }
  };

  const handleNotificationClick = (
    id: number,
    application?: string,
    instanceId?: number,
    topic?: string
  ) => {
    markNotificationsRead([id]);

    if (application && instanceId) {
      const path = getNotificationRedirectPath(application, instanceId, topic);
      if (path) {
        router.push(path);
        if (onClose) onClose();
      }
    }
  };

  const hasUnread =
    activeTab === "all"
      ? notifications.some((n) => n.isUnread)
      : notifications.some((n) => n.isUnread && n.category === activeTab);

  // Calculate count based on the active tab
  // If 'all', show total number of notifications
  // If specific category, show number of notifications in that category
  const displayCount =
    activeTab === "all"
      ? notifications.length
      : notifications.filter((n) => n.category === activeTab).length;

  // Calculate dynamic tabs based on notification categories (applications)
  const uniqueCategories = Array.from(
    new Set(notifications.map((n) => n.category))
  ).filter(Boolean);
  const tabs =
    notifications.length === 0
      ? []
      : [
          { id: "all", label: "All" },
          ...uniqueCategories.map((cat) => ({
            id: cat,
            label: cat.charAt(0).toUpperCase() + cat.slice(1),
          })),
        ];

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        role="button"
        tabIndex={0}
        className={`${styles.style1} ${isClosing ? styles.fadeOut : styles.fadeIn}`}
        onClick={handleClose}
        onKeyDown={(e) => {
          if (e.key === "Escape" || e.key === "Enter") {
            handleClose();
          }
        }}
      />

      <div
        className={`${styles.style2} ${isClosing ? styles.slideDown : styles.slideUp}`}
      >
        {/* Mobile Handle */}
        <NotificationHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          count={displayCount}
          onClose={handleClose}
          tabs={tabs}
          onMarkAllRead={handleMarkAllRead}
          hasUnread={hasUnread}
        />
        <div
          className={`${styles.style3} ${displayCount === 0 ? styles.style4 : styles.style5}`}
        >
          <NotificationList
            activeTab={activeTab}
            notifications={notifications}
            onNotificationClick={handleNotificationClick}
          />
        </div>
      </div>
    </>
  );
}
